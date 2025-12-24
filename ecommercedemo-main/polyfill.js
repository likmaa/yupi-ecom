import { Buffer } from 'buffer';

if (typeof global.SlowBuffer === 'undefined') {
    // Polyfill SlowBuffer as Buffer, ensuring prototype methods like .equals exist (mapped to .equal if needed?)
    global.SlowBuffer = Buffer;

    // buffer-equal-constant-time checks SlowBuffer.prototype.equal
    // Node's Buffer has .equals, but old SlowBuffer might have had .equal? 
    // Actually, checking source of buffer-equal-constant-time:
    // var origSlowBufEqual = SlowBuffer.prototype.equal;
    // If it's undefined, it might be fine IF the lib handles it?
    // If not, we might need to alias equals to equal?
}
