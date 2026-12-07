import { createHash } from 'node:crypto';
import { Image } from '../lib/index.js';

function spread(image, tile) {
  return image.tileSpread({ tile });
}

const smallW = 8;
const smallH = 8;
const smallData = new Uint8Array(smallW * smallH);
for (let i = 0; i < smallData.length; i++) smallData[i] = (i * 5 + 2) & 255;
const sample = new Image(smallW, smallH, { colorModel: 'GREY', data: smallData });
const small = spread(sample, 4);
console.log('block', small.map((value) => value.toFixed(2)).join(' '));

const bigW = 32;
const bigH = 24;
const bigData = new Uint8Array(bigW * bigH);
for (let i = 0; i < bigData.length; i++) bigData[i] = (i * 9 + 3) & 255;
const roll = new Image(bigW, bigH, { colorModel: 'GREY', data: bigData });
const values = spread(roll, 8);
const bytes = Buffer.alloc(values.length * 2);
values.forEach((value, index) => bytes.writeUInt16LE(Math.round(value), index * 2));
console.log('sheet', createHash('sha256').update(bytes).digest('hex'));
