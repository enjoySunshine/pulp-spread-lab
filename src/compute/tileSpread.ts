import type { Image } from '../Image.ts';

export interface TileSpreadOptions {
  /**
   * Width and height in pixels of the square tiles.
   */
  tile: number;
}

/**
 * Compute the variance ("spread") of every square tile of an image.
 *
 * The image is cut into tiles of `tile` by `tile` pixels, starting from the top
 * left corner. Tiles are returned from left to right, then from top to bottom.
 * The variance of each channel is computed over all the pixels of the tile.
 * @see {@link https://en.wikipedia.org/wiki/Variance}
 * @param image - Image to process.
 * @param options - Tile spread options.
 * @returns The population variance of each channel of every tile, in tile
 * order then channel order.
 */
export function tileSpread(image: Image, options: TileSpreadOptions): number[] {
  const { tile } = options;
  if (!Number.isInteger(tile) || tile < 1) {
    throw new RangeError(`tile must be a positive integer. Received ${tile}`);
  }
  if (image.width % tile !== 0 || image.height % tile !== 0) {
    throw new RangeError(
      `image width and height (${image.width}; ${image.height}) must be multiples of the tile size (${tile})`,
    );
  }

  const nbValues = tile * tile;
  const result: number[] = [];
  for (let row = 0; row < image.height; row += tile) {
    for (let column = 0; column < image.width; column += tile) {
      for (let channel = 0; channel < image.channels; channel++) {
        let sum = 0;
        for (let currentRow = row; currentRow < row + tile; currentRow++) {
          const firstIndex = currentRow * image.width + column;
          for (let index = firstIndex; index < firstIndex + tile; index++) {
            sum += image.getValueByIndex(index, channel);
          }
        }
        const mean = sum / nbValues;

        let squaredDeviations = 0;
        for (let currentRow = row; currentRow < row + tile; currentRow++) {
          const firstIndex = currentRow * image.width + column;
          for (let index = firstIndex; index < firstIndex + tile; index++) {
            squaredDeviations +=
              (image.getValueByIndex(index, channel) - mean) ** 2;
          }
        }
        result.push(squaredDeviations / nbValues);
      }
    }
  }
  return result;
}
