import path from 'path';
import { fileURLToPath } from 'url';
import { readCsvFile, parseCsv } from './csv.reader.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function findBiggest(battery:string, couldBeLast = false) : {value: number, index: number} {
  const biggest = {value: -1, index: -1};
  const length = couldBeLast ? battery.length : battery.length -1;
  for(let i = 0; i < length; i++) {
    const digit = Number(battery[i]);
    if(digit === 9) {
      return {value: 9, index: i};
    }
    if(digit > biggest.value) {
      biggest.value = digit;
      biggest.index = i;
    }
  }
  return biggest;
}

async function main(filePath = 'input.csv') {
  const fullPath = path.join(__dirname, filePath);
  const batteries = await readCsvFile(fullPath);

  let total = 0;
  for(const battery of parseCsv(batteries)) {
    const biggestFirst = findBiggest(battery);
    const biggestSecond = findBiggest(battery.slice(biggestFirst.index+1), true);
    const result = `${biggestFirst.value}${biggestSecond.value}`;
    total += Number(result);
  }
  console.log(`Total for file ${filePath}:`, total);
}

function maxNumberAfterRemoving(digits: string[], toRemove: number): string {
  const stack: string[] = [];

  for (const digit of digits) {
    while (
      toRemove > 0 &&
      stack.length &&
      stack[stack.length - 1] < digit
    ) {
      stack.pop();
      toRemove--;
    }
    stack.push(digit);
  }

  return stack.slice(0, stack.length - toRemove).join('');
}

async function main2(filePath = 'input.csv') {
  const fullPath = path.join(__dirname, filePath);
  const batteries = await readCsvFile(fullPath);

  let total = 0;

  for (const battery of parseCsv(batteries)) {
    const toBeRemovedCount = battery.length - 12;
    const result = maxNumberAfterRemoving(battery.split(''), toBeRemovedCount);
    total += Number(result);
  }

  console.log(`Total for file ${filePath}:`, total);
}

main2('input.csv');