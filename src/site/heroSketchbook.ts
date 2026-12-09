export const HERO_FINAL_START_SECONDS = 2.04;
export const HERO_INTRO_SECONDS = 3.3;
export const HERO_REPLAY_INTERVAL_MS = 12_000;
export const HERO_REPLAY_DURATION_MS = 720;

/** Original product studies, shown once in this order on each hero visit. */
export const HERO_SKETCH_SHEETS = [
  { id: "wearable", en: "SMART WEARABLE", zh: "智能穿戴", noteEn: "WRIST STUDY / 01", noteZh: "腕上構思 / 01", delay: 0, duration: 0.25 },
  { id: "companion", en: "COMPANION ROBOT", zh: "陪伴機械人", noteEn: "FORM + CHARACTER", noteZh: "形態 + 個性", delay: 0.25, duration: 0.24 },
  { id: "glasses", en: "SMART GLASSES", zh: "智能眼鏡", noteEn: "OPTICS + FRAME", noteZh: "光學 + 鏡架", delay: 0.48, duration: 0.23 },
  { id: "joint", en: "ROBOTIC ARM / JOINT", zh: "機械臂 / 關節", noteEn: "MOTION STUDY", noteZh: "運動構思", delay: 0.70, duration: 0.22 },
  { id: "speaker", en: "HOME DEVICE", zh: "家居裝置", noteEn: "LIGHT RING STUDY", noteZh: "燈環構思", delay: 0.90, duration: 0.21 },
  { id: "humanoid", en: "HUMANOID SERVICE ROBOT", zh: "人形服務機械人", noteEn: "BODY + BALANCE", noteZh: "機身 + 平衡", delay: 1.09, duration: 0.20 },
  { id: "drone", en: "DRONE", zh: "無人機", noteEn: "FLIGHT FRAME", noteZh: "飛行機架", delay: 1.27, duration: 0.19 },
  { id: "handheld", en: "HANDHELD AI CAMERA", zh: "手持 AI 鏡頭裝置", noteEn: "CAMERA + GRIP", noteZh: "鏡頭 + 握持", delay: 1.44, duration: 0.18 },
  { id: "quadruped", en: "QUADRUPED ROBOT", zh: "四足機械人", noteEn: "GAIT + STABILITY", noteZh: "步態 + 穩定", delay: 1.60, duration: 0.17 },
  { id: "kiosk", en: "SMART RETAIL KIOSK", zh: "智能零售亭", noteEn: "INTERACTION STUDY", noteZh: "互動構思", delay: 1.75, duration: 0.16 },
  { id: "board", en: "CONTROL BOARD", zh: "控制電路板", noteEn: "SIGNAL + CONTROL", noteZh: "訊號 + 控制", delay: 1.89, duration: 0.15 },
] as const;

export const HERO_REPLAY_SHEETS = ["glasses", "humanoid", "board"] as const;

export type HeroSketchKind = (typeof HERO_SKETCH_SHEETS)[number]["id"];
