import { readCsvFile, parseCsv } from "../csv.reader.ts";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const waypoints = "roygbv";
const waypointsArr = waypoints.split("");
const fullPath = path.join(__dirname, "input.csv");

const rawProgram = await readCsvFile(fullPath);
const defaultProgram = parseCsv(rawProgram).at(0)?.split("") ?? [];

function distanceToWaypoint(currentPosition: number, desiredPosition: number): number {
  //  return Math.abs(currentPosition - desiredPosition);
  const distance = desiredPosition - currentPosition;
  if (distance > 0) {
    return distance;
  } else {
    return waypointsArr.length + distance;
  }
}

async function main(program: string[] = []) {
  let currentPosition = 0;
  let totalTravelledDistance = 0;

  for (const instruction of program) {
    // console.log('Instruction:', instruction);
    const desiredPosition = waypointsArr.indexOf(instruction);
    // console.log('Current position:', currentPosition, 'Desired position:', desiredPosition);

    if (currentPosition !== desiredPosition) {
      // console.log('Distance to waypoint:', distanceToWaypoint(currentPosition, desiredPosition));
      totalTravelledDistance += distanceToWaypoint(currentPosition, desiredPosition);
    } else {
      // console.log('Already at waypoint + 6');
      totalTravelledDistance += waypointsArr.length;
    }

    currentPosition = desiredPosition;
  }
  console.log("Total travelled distance:", totalTravelledDistance);
}

function maximumDistance() {
  const occurances = waypointsArr.reduce(
    (acc, waypoint) => {
      acc[waypoint] = 0;
      return acc;
    },
    {} as Record<string, number>,
  );

  for (const instruction of defaultProgram) {
    occurances[instruction] += 1;
  }

  let maxDistanceProgram = "";
  let currentPosition = 0;
  let remaining = defaultProgram.length;

  while (remaining > 0) {
    const nextWaypoint = Object.entries(occurances).reduce(
      (acc, [waypoint, count]) => {
        if (count > 0) {
          const distance = distanceToWaypoint(currentPosition, waypointsArr.indexOf(waypoint));
          console.log("Waypoint:", waypoint, "Distance:", distance, "Count:", count);
          if (distance > acc.distance) {
            return { waypoint, distance };
          }
        }
        return acc;
      },
      { waypoint: "", distance: -Infinity },
    );

    maxDistanceProgram += nextWaypoint.waypoint;
    occurances[nextWaypoint.waypoint] -= 1;
    currentPosition = waypointsArr.indexOf(nextWaypoint.waypoint);
    remaining -= 1;
  }

  console.log("Maximum distance program:", maxDistanceProgram);
  return maxDistanceProgram.split("");
}

main(maximumDistance());
