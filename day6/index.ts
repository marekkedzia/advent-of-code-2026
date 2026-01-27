import path from 'path';
import { fileURLToPath } from 'url';
import { readCsvFile, parseCsv, parseCsv2 } from './csv.reader.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main(filePath = 'input.csv') {
  const [nums, ops] = parseCsv(await readCsvFile(path.join(__dirname, filePath)));
  let total = 0;
  for(let i = 0; i < nums.length; i++) {
    const rowTotal = nums[i].reduce((acc, curr)=> {
      if(ops[i] === '*') {
        return acc * curr;
      } else {
        return acc + curr;
      }
    });
    total += rowTotal;
  }
  console.log(`Total for file ${filePath}:`, total);
}

async function main2(filePath = 'input.csv') {
  const [nums, ops] = parseCsv2(await readCsvFile(path.join(__dirname, filePath)));
  let total = 0;
  for(let i = 0; i < nums.length; i++) {
    const rowTotal = nums[i].reduce((acc, curr)=> {
      if(ops[i] === '*') {
        return acc * curr;
      } else {
        return acc + curr;
      }
    });
    total += rowTotal;
  }
  console.log(`Total for file ${filePath}:`, total);
}

main2('input.csv');