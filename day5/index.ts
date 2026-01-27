import path from 'path';
import { fileURLToPath } from 'url';
import { readCsvFile, parseCsv } from './csv.reader.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function isIdInRange(id: number, range: {start:number, end:number}, middleIndex: number): boolean {
  if(isNaN(id) || isNaN(range?.start) || isNaN(range?.end)) {
    throw new Error(`Invalid number detected. id: ${id}, range.start: ${range?.start}, range.end: ${range?.end}, middleIndex: ${middleIndex}`);
  }
  return id >= range.start && id <= range.end;
}

function search(ranges: {start:number, end:number}[], id: number, startIndex: number, endIndex: number): boolean {
  for(let i = startIndex; i <= endIndex; i++) {
    const range = ranges[i];
    if(isIdInRange(id, range, i)) {
      return true;
    }
  }
  return false;
}

async function main(filePath = 'input.csv') {
  const [ranges, ids] = parseCsv(await readCsvFile(path.join(__dirname, filePath)));
  ranges.sort((a, b) => a.start - b.start);
  let total = 0;

  for(const idStr of ids) {
    const id = Number(idStr);
    if(search(ranges, id, 0, ranges.length - 1)) {
      total += 1;
    }
  }

  console.log(`Total for file ${filePath}:`, total);
}

async function main2(filePath = 'input.csv') {
  const [ranges] = parseCsv(await readCsvFile(path.join(__dirname, filePath)));
  ranges.sort((a, b) => a.start - b.start);
  let total = 0;

  function processRanges(ranges: {start:number, end:number}[]) {
    if (ranges.length === 1) {
      total += ranges[0].end - ranges[0].start + 1;
      return;
    }

    const firstRange = ranges[0];
    const secondRange = ranges[1];

    if(secondRange.start <= firstRange.end + 1) {
      const mergedRange = { start: firstRange.start, end: Math.max(firstRange.end, secondRange.end) };
      processRanges([mergedRange, ...ranges.slice(2)]);
    } else {
      total += firstRange.end - firstRange.start + 1;
      processRanges(ranges.slice(1));
    }
  }

  processRanges(ranges);
  console.log(`Total for file ${filePath}:`, total);
}

main2('input.csv');