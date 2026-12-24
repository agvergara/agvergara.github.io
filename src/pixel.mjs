import { deflateSync } from 'node:zlib';

export class Canvas {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.d = new Array(w * h).fill(null);
  }
  get(x, y) {
    return x < 0 || y < 0 || x >= this.w || y >= this.h ? null : this.d[y * this.w + x];
  }
  px(x, y, c) {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c;
    return this;
  }
  rect(x, y, w, h, c) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c);
    return this;
  }
  oval(cx, cy, rx, ry, c) {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
      for (let x = Math.floor(cx - rx); x <= cx + rx; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) this.px(x, y, c);
    return this;
  }
  line(x1, y1, x2, y2, c) {
    const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)) || 1;
    for (let i = 0; i <= n; i++) this.px(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n, c);
    return this;
  }
  art(x, y, rows, colors) {
    rows.forEach((row, j) => {
      [...row].forEach((k, i) => {
        if (colors[k]) this.px(x + i, y + j, colors[k]);
      });
    });
    return this;
  }
  outline(c) {
    const edge = [];
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++)
        if (!this.get(x, y) && (this.get(x - 1, y) || this.get(x + 1, y) || this.get(x, y - 1) || this.get(x, y + 1))) edge.push([x, y]);
    for (const [x, y] of edge) this.px(x, y, c);
    return this;
  }
  draw(other, x, y) {
    for (let j = 0; j < other.h; j++)
      for (let i = 0; i < other.w; i++) {
        const c = other.get(i, j);
        if (c) this.px(x + i, y + j, c);
      }
    return this;
  }
  png(color, scale = 1) {
    const [w, h] = [this.w * scale, this.h * scale];
    const raw = Buffer.alloc(h * (w * 4 + 1));
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const c = this.get(Math.floor(x / scale), Math.floor(y / scale));
        if (c) raw.set([...color(c), 255], y * (w * 4 + 1) + 1 + x * 4);
      }
    const chunk = (type, data) => {
      const body = Buffer.concat([Buffer.from(type), data]);
      const out = Buffer.alloc(body.length + 8);
      out.writeUInt32BE(data.length);
      body.copy(out, 4);
      out.writeUInt32BE(crc(body), body.length + 4);
      return out;
    };
    const head = Buffer.alloc(13);
    head.writeUInt32BE(w);
    head.writeUInt32BE(h, 4);
    head.set([8, 6, 0, 0, 0], 8);
    return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', head), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
  }
}

function crc(buffer) {
  let c = ~0;
  for (const b of buffer) {
    c ^= b;
    for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
  }
  return ~c >>> 0;
}
