export interface MachineSpec {
  vramGb: number;
  ramGb: number;
  nvmeGbps: number;
}

export interface TierAllocation {
  modelSizeGb: number;
  vramResidentGb: number;
  ramHotCacheGb: number;
  ssdStreamGb: number;
  mode: "vram-only" | "vram-ram-hybrid" | "gpu-ram-ssd-moe";
  estimatedTokPerSec: number;
}

export function planMemoryTiers(hw: MachineSpec, modelSizeGb: number): TierAllocation {
  const usableVram = Math.max(0, hw.vramGb - 2.2);
  const usableRam = Math.max(0, hw.ramGb * 0.72);

  const vramResidentGb = Math.min(modelSizeGb, usableVram);
  const afterVram = Math.max(0, modelSizeGb - vramResidentGb);
  const ramHotCacheGb = Math.min(afterVram, usableRam);
  const ssdStreamGb = Math.max(0, afterVram - ramHotCacheGb);

  let mode: TierAllocation["mode"] = "vram-only";
  let est = 98;
  if (ssdStreamGb > 0.1) {
    mode = "gpu-ram-ssd-moe";
    est = Math.max(12, Math.round(28 + hw.nvmeGbps * 2.6 - ssdStreamGb * 0.18));
  } else if (ramHotCacheGb > 0.1) {
    mode = "vram-ram-hybrid";
    est = Math.max(24, Math.round(64 - ramHotCacheGb * 0.32));
  }

  return {
    modelSizeGb: Number(modelSizeGb.toFixed(1)),
    vramResidentGb: Number(vramResidentGb.toFixed(1)),
    ramHotCacheGb: Number(ramHotCacheGb.toFixed(1)),
    ssdStreamGb: Number(ssdStreamGb.toFixed(1)),
    mode,
    estimatedTokPerSec: est,
  };
}
