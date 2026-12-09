export const HERO_FINAL_START_SECONDS = 2.04;
export const HERO_INTRO_SECONDS = 3.3;
export const HERO_REPLAY_INTERVAL_MS = 12_000;
export const HERO_REPLAY_STEP_SECONDS = 0.2;
export const HERO_REPLAY_SHEET_DURATION_SECONDS = 0.24;
export const HERO_REPLAY_SETTLE_MS = 80;

/** Original product studies, shown once in this order on each hero visit. */
export const HERO_SKETCH_SHEETS = [
  { id: "pendant", en: "AI PENDANT / CLIP-ON", zh: "AI 吊墜 / 夾戴式裝置", noteEn: "CAMERA + MIC ARRAY", noteZh: "鏡頭 + 咪高峰陣列", delay: 0, duration: 0.20 },
  { id: "humanoid", en: "HUMANOID SERVICE ROBOT", zh: "人形服務機械人", noteEn: "BODY + BALANCE", noteZh: "機身 + 平衡", delay: 0.20, duration: 0.19 },
  { id: "glasses", en: "CAMERA SMART GLASSES", zh: "鏡頭智能眼鏡", noteEn: "CAMERA + WAVEGUIDE", noteZh: "鏡頭 + 光波導", delay: 0.38, duration: 0.18 },
  { id: "ring", en: "SMART SENSOR RING", zh: "智能感測戒指", noteEn: "SENSORS + FORM", noteZh: "感測器 + 形態", delay: 0.55, duration: 0.18 },
  { id: "joint", en: "ROBOTIC ARM / JOINT", zh: "機械臂 / 關節", noteEn: "MOTION STUDY", noteZh: "運動構思", delay: 0.71, duration: 0.17 },
  { id: "hub", en: "SMART HOME HUB", zh: "智能家居中樞", noteEn: "FAR-FIELD MIC + LIGHT", noteZh: "遠場咪高峰 + 燈環", delay: 0.86, duration: 0.17 },
  { id: "handheld", en: "AI CAMERA / TRANSLATOR", zh: "AI 鏡頭 / 翻譯裝置", noteEn: "CAMERA + GRIP", noteZh: "鏡頭 + 握持", delay: 1.01, duration: 0.16 },
  { id: "edge", en: "EDGE AI COMPUTE BOX", zh: "邊緣 AI 運算盒", noteEn: "PORTS + THERMALS", noteZh: "接口 + 散熱", delay: 1.15, duration: 0.16 },
  { id: "quadruped", en: "QUADRUPED ROBOT", zh: "四足機械人", noteEn: "GAIT + STABILITY", noteZh: "步態 + 穩定", delay: 1.29, duration: 0.16 },
  { id: "sensor", en: "RADAR + CAMERA + IMU", zh: "雷達 + 鏡頭 + IMU", noteEn: "SENSOR MODULE", noteZh: "感測模組", delay: 1.43, duration: 0.15 },
  { id: "kiosk", en: "SMART RETAIL KIOSK", zh: "智能零售亭", noteEn: "CAMERA + INTERACTION", noteZh: "鏡頭 + 互動", delay: 1.57, duration: 0.15 },
  { id: "drone", en: "DELIVERY DRONE", zh: "配送無人機", noteEn: "FLIGHT + PAYLOAD", noteZh: "飛行 + 載荷", delay: 1.71, duration: 0.15 },
  { id: "board", en: "AI CIRCUIT BOARD", zh: "AI 電路板", noteEn: "AI CHIP + SIGNAL", noteZh: "AI 晶片 + 訊號", delay: 1.89, duration: 0.15 },
] as const;

export const HERO_REPLAY_SHEETS = ["glasses", "humanoid", "board"] as const;
export const HERO_REPLAY_DURATION_MS =
  (HERO_REPLAY_SHEETS.length - 1) * HERO_REPLAY_STEP_SECONDS * 1000 +
  HERO_REPLAY_SHEET_DURATION_SECONDS * 1000 +
  HERO_REPLAY_SETTLE_MS;

export type HeroSketchKind = (typeof HERO_SKETCH_SHEETS)[number]["id"];
