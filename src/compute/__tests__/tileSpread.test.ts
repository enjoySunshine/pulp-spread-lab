import { expect, test } from 'vitest';

import { tileSpread } from '../tileSpread.ts';

test('8x8 GREY image cut into 4x4 tiles', () => {
  const data: number[][] = [];
  for (let row = 0; row < 8; row++) {
    const currentRow: number[] = [];
    for (let column = 0; column < 8; column++) {
      currentRow.push(((row * 8 + column) * 5 + 2) & 255);
    }
    data.push(currentRow);
  }
  const image = testUtils.createGreyImage(data);

  const result = tileSpread(image, { tile: 4 });

  expect(result).toStrictEqual([2031.25, 2031.25, 7551.25, 8175.25]);
});

test('tile order is left to right, then top to bottom', () => {
  const image = testUtils.createGreyImage([
    [0, 0, 0, 2],
    [0, 0, 0, 2],
    [0, 0, 0, 4],
    [3, 3, 0, 4],
  ]);

  const result = tileSpread(image, { tile: 2 });

  expect(result).toStrictEqual([0, 1, 2.25, 4]);
});

test('multi-channel image', () => {
  const image = testUtils.createRgbImage([
    [0, 0, 0, 10, 20, 30, 5, 5, 5, 5, 5, 5],
    [10, 20, 30, 0, 0, 0, 5, 5, 5, 5, 5, 5],
  ]);

  const result = tileSpread(image, { tile: 2 });

  expect(result).toStrictEqual([25, 100, 225, 0, 0, 0]);
});

test('tile must be a positive integer', () => {
  const image = testUtils.createGreyImage([
    [0, 1],
    [2, 3],
  ]);

  expect(() => tileSpread(image, { tile: 0 })).toThrow(
    'tile must be a positive integer. Received 0',
  );
  expect(() => tileSpread(image, { tile: 1.5 })).toThrow(
    'tile must be a positive integer. Received 1.5',
  );
});

test('image dimensions must be multiples of the tile size', () => {
  const image = testUtils.createGreyImage([
    [0, 1, 2],
    [3, 4, 5],
  ]);

  expect(() => tileSpread(image, { tile: 2 })).toThrow(
    'image width and height (3; 2) must be multiples of the tile size (2)',
  );
});
