export const HERO_FINAL_START_SECONDS = 1.65;
export const HERO_INTRO_SECONDS = 2.85;

/** Original product studies, shown once in this order on each hero visit. */
export const HERO_SKETCH_SHEETS = [
  { id: "wearable", en: "SMART WEARABLE", zh: "智能穿戴", noteEn: "WRIST STUDY / 01", noteZh: "腕上構思 / 01", delay: 0, duration: 0.24 },
  { id: "glasses", en: "SMART GLASSES", zh: "智能眼鏡", noteEn: "OPTICS + FRAME", noteZh: "光學 + 鏡架", delay: 0.22, duration: 0.23 },
  { id: "speaker", en: "HOME DEVICE", zh: "家居裝置", noteEn: "LIGHT RING STUDY", noteZh: "燈環構思", delay: 0.43, duration: 0.22 },
  { id: "companion", en: "COMPANION ROBOT", zh: "陪伴機械人", noteEn: "FORM + CHARACTER", noteZh: "形態 + 個性", delay: 0.63, duration: 0.21 },
  { id: "drone", en: "DRONE", zh: "無人機", noteEn: "FLIGHT FRAME", noteZh: "飛行機架", delay: 0.82, duration: 0.2 },
  { id: "joint", en: "ROBOTIC JOINT", zh: "機械關節", noteEn: "MOTION STUDY", noteZh: "運動構思", delay: 1, duration: 0.19 },
  { id: "handheld", en: "HANDHELD AI", zh: "手持 AI 裝置", noteEn: "CAMERA + GRIP", noteZh: "鏡頭 + 握持", delay: 1.17, duration: 0.18 },
  { id: "kiosk", en: "RETAIL KIOSK", zh: "智能零售亭", noteEn: "INTERACTION STUDY", noteZh: "互動構思", delay: 1.33, duration: 0.17 },
  { id: "board", en: "CONTROL BOARD", zh: "控制電路板", noteEn: "SIGNAL + CONTROL", noteZh: "訊號 + 控制", delay: 1.48, duration: 0.16 },
] as const;

export type HeroSketchKind = (typeof HERO_SKETCH_SHEETS)[number]["id"];
