import { planMemoryTiers } from "./tierPlanner.js";

function flagNum(args: string[], flag: string, defVal: number): number {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? Number(args[idx + 1]) : defVal;
}

const args = process.argv.slice(2);
const plan = planMemoryTiers(
  {
    vramGb: flagNum(args, "--vram-gb", 24),
    ramGb: flagNum(args, "--ram-gb", 64),
    nvmeGbps: flagNum(args, "--nvme-gbps", 6.8),
  },
  flagNum(args, "--model-gb", 87.3)
);

console.log(JSON.stringify(plan, null, 2));
