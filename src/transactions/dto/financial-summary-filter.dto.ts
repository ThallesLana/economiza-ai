import {
  IsOptional,
  IsDateString,
  IsUUID,
  IsInt,
  Min,
  Max,
  ValidateIf,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { AtLeastOneSummaryFilter } from './at-least-one-summary-filter.validator';

export class FinancialSummaryFilterDto {
  @AtLeastOneSummaryFilter({
    message:
      'Informe pelo menos um dos filtros: year, year+month ou startDate+endDate.',
  })
  _atLeastOne!: any;
  @IsOptional()
  @IsDateString()
  @ValidateIf((o: FinancialSummaryFilterDto) => !o.year)
  startDate?: string;

  @IsOptional()
  @IsDateString()
  @ValidateIf((o: FinancialSummaryFilterDto) => !o.year)
  endDate?: string;

  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @IsOptional()
  @Transform(({ value }) => parseInt(String(value), 10))
  @IsInt()
  @Min(2000)
  @Max(new Date().getFullYear())
  @ValidateIf((o: FinancialSummaryFilterDto) => !o.startDate && !o.endDate)
  year?: number;

  @IsOptional()
  @Transform(({ value }) => parseInt(String(value), 10))
  @IsInt()
  @Min(1)
  @Max(12)
  @ValidateIf((o: FinancialSummaryFilterDto) => Boolean(o.year))
  month?: number;
}
