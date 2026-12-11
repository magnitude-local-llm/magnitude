# magnitude

Sparse Mixture-of-Experts (MoE) memory-tiering calculator and agent endpoint helper in **TypeScript** for **Magnitude (`magnitudedev/magnitude`)**—the Apache-2.0 local AI inference engine that profiles your GPU/RAM/NVMe SSD, tunes compute kernels per machine, streams massive open-weight models (`Qwen`, `DeepSeek`, `Nemotron`, `Gemma`) across memory tiers, and serves an offline OpenAI-compatible API.

<p align="center">
<img width="1280" height="960" alt="images1" src="https://github.com/user-attachments/assets/5b435d9b-1217-4548-952b-ce27794418c0" />
<img width="1280" height="480" alt="images2" src="https://github.com/user-attachments/assets/0a5c4d3b-e6e8-4370-af91-fb5d6b2a3702" />


## GPU + RAM + NVMe Tiering Planner

- **Expert Placement Engine (`src/tierPlanner.ts`)** — splits quantized model weights (`2-bit IQ2/Q2_0`, `3-bit IQ3_S`, `NVFP4`, `Q4_K_M`) across resident VRAM, hot system RAM cache, and sequential NVMe SSD lookup tables to estimate sustainable `tok/s`.
- **Agent Wiring Config (`configs/agents.json`)** — exports zero-key local OpenAI base URLs (`http://127.0.0.1:4141/v1`) for **Claude Code**, **Codex**, **OpenCode**, **Cline**, **Pi**, and **Hermes**.
<img width="1200" height="675" alt="images3" src="https://github.com/user-attachments/assets/668f19e9-fb9f-44fa-a0d2-83030c9ac80d" />

```bash
npm install && npm run build
node dist/cli.js --vram-gb 24 --ram-gb 64 --model-gb 87.3 --nvme-gbps 6.8
```

<p align="center">
<img width="1280" height="720" alt="images4" src="https://github.com/user-attachments/assets/c6a4de1a-bd57-481d-8662-5a48eacd8d9c" />
