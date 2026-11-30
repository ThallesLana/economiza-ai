import * as bufferModule from 'node:buffer';

// Node 25+ removed SlowBuffer, which buffer-equal-constant-time (used by jsonwebtoken) expects at load time.
const mutableBuffer = bufferModule as unknown as {
  Buffer: typeof Buffer;
  SlowBuffer?: typeof Buffer;
};

if (!mutableBuffer.SlowBuffer) {
  mutableBuffer.SlowBuffer = mutableBuffer.Buffer;
}
