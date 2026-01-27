import path from 'path';
import { fileURLToPath } from 'url';
import { readCsvFile, parseCsv } from './csv.reader.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function countAdjacentCells(map: ('@' | '.')[][], row: number, col: number): number {
  function filterAndCount(cells: ('@' | '.')[]): number {
    return cells.filter(cell => cell === '@').length;
  }

  function findNeighborValue(rowOffset: number, colOffset: number): '@' | '.' {
    const newRow = row + rowOffset;
    const newCol = col + colOffset;
    const isOutOfBounds = newRow < 0 || newRow >= map.length || newCol < 0 || newCol >= map[newRow].length;
    if (isOutOfBounds) {
      return '.';
    }
    return map[newRow][newCol];
  }

  return filterAndCount([
    findNeighborValue(-1, 0),
    findNeighborValue(1, 0),
    findNeighborValue(0, -1),
    findNeighborValue(0, 1),
    findNeighborValue(-1, -1),
    findNeighborValue(-1, 1),
    findNeighborValue(1, -1),
    findNeighborValue(1, 1)
  ]);
}

async function main(filePath = 'input.csv') {
  let total = 0;
  const map = parseCsv(await readCsvFile(path.join(__dirname, filePath)));

  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < map[row].length; col++) {
      if(map[row][col] === '.') {
        continue;
      }

      const adjacentCount = countAdjacentCells(map, row, col);
      if(adjacentCount < 4) {
        total += 1;
      }
    }
  }
  console.log(`Total for file ${filePath}:`, total);
}

async function main2(filePath = 'input.csv') {
  let total = 0;
  let addedThisRound = true;
  const map = parseCsv(await readCsvFile(path.join(__dirname, filePath)));
  const foundPositions: {row: number, col: number}[] = [];

  while(addedThisRound) {
    addedThisRound = false;
    for (let row = 0; row < map.length; row++) {
      for (let col = 0; col < map[row].length; col++) {
        if(map[row][col] === '.') {
          continue;
        }

        const adjacentCount = countAdjacentCells(map, row, col);
        if(adjacentCount < 4) {
          total += 1;
          addedThisRound = true;
          foundPositions.push({row, col});
        }
      }
    }
    for(const pos of foundPositions) {
      map[pos.row][pos.col] = '.';
    }
    foundPositions.length = 0;
  }
  console.log(`Total for file ${filePath}:`, total);
}

main2('input.csv');