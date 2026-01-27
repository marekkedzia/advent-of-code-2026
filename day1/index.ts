import { readCsvFile, parseCsv } from './csv.reader.ts';
import path from 'path';
import { fileURLToPath } from 'url';

type RotationDirection = 'L' | 'R';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main(
  range = 100,
  startPosition = 50,
  filePath = 'input.csv'
) {
  const fullPath = path.join(__dirname, filePath);

  const rawActions = await readCsvFile(fullPath);
  const actions = parseCsv(rawActions);

  let currentPosition = startPosition;
  let clicked = 0;

  for (const action of actions) {
    const actionDirection = action.charAt(0) as RotationDirection;
    const actionValue = parseInt(action.slice(1), 10);

    if (actionDirection === 'L') currentPosition -= actionValue;
    if (actionDirection === 'R') currentPosition += actionValue;

    const mod = currentPosition % range;
    currentPosition = mod < 0 ? mod + range : mod;
    if (currentPosition < 0) {
      clicked++;
    } else if (currentPosition === 0 || currentPosition === range) {
      clicked++;
    } 
  }

  console.log(`Final Position: ${currentPosition}, Clicked: ${clicked}`);
}

async function main2(
  range = 100,
  startPosition = 50,
  filePath = 'input.csv'
) {
  const fullPath = path.join(__dirname, filePath);
  const rawActions = await readCsvFile(fullPath);
  const actions = parseCsv(rawActions);

  let currentPosition = startPosition;
  let clicked = 0;

  function calcClicks(
    start: number, 
    steps: number, 
    direction: RotationDirection
  ): number {
    const fullRotations = Math.floor(steps / range);
    const remainder = steps % range;
    
    let total = fullRotations;
    
    let distanceToZero = direction === 'R' 
      ? (range - start) % range 
      : start;
    
    if (remainder >= distanceToZero && distanceToZero > 0) {
      total++;
    }
    
    return total;
  }

  for (const action of actions) {
    const dir = action.charAt(0) as RotationDirection;
    const steps = parseInt(action.slice(1), 10);
    
    clicked += calcClicks(currentPosition, steps, dir);
    
    if (dir === 'R') {
      currentPosition = (currentPosition + steps) % range;
    } else {
    currentPosition = (currentPosition - steps % range + range) % range;
    }
  }

  console.log(`Final Position: ${currentPosition}, Clicked: ${clicked}`);
}

main2();