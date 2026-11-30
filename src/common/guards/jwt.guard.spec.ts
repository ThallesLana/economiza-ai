import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { JwtGuard } from './jwt.guard';

function createMockContext(cookies: Record<string, unknown> = {}) {
  const request: Record<string, unknown> = { cookies };
  const context = {
    switchToHttp: () => ({
      getRequest: () => request,
    }),
  } as unknown as ExecutionContext;
  return { context, request };
}

describe('JwtGuard', () => {
  const originalSecret = process.env.JWT_SECRET;
  let guard: JwtGuard;

  beforeEach(() => {
    process.env.JWT_SECRET = 'test-secret';
    guard = new JwtGuard();
  });

  afterEach(() => {
    process.env.JWT_SECRET = originalSecret;
  });

  it('should be defined', () => {
    expect(guard).toBeDefined();
  });

  it('should throw UnauthorizedException when token is missing', () => {
    const { context } = createMockContext();
    expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
  });

  it('should throw UnauthorizedException when token is invalid', () => {
    const { context } = createMockContext({ jwt: 'invalid-token' });
    expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
  });

  it('should attach payload and return true for a valid token', () => {
    const token = jwt.sign(
      { id: 'user-1', email: 'test@example.com' },
      'test-secret',
    );
    const { context, request } = createMockContext({ jwt: token });

    expect(guard.canActivate(context)).toBe(true);
    expect(request.user).toMatchObject({
      id: 'user-1',
      email: 'test@example.com',
    });
  });
});
