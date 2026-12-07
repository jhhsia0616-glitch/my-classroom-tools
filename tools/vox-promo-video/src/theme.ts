import { loadFont as loadFranklin } from "@remotion/google-fonts/LibreFranklin";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";
import { loadFont as loadType } from "@remotion/google-fonts/SpecialElite";

// 英文字體只載入拉丁字元（檔案小）；中文用 macOS 內建蘋方
const franklin = loadFranklin("normal", { weights: ["500", "800", "900"], subsets: ["latin"] });
const playfair = loadPlayfair("normal", { weights: ["700", "900"], subsets: ["latin"] });
const marker = loadMarker("normal", { weights: ["400"], subsets: ["latin"] });
const type = loadType("normal", { weights: ["400"], subsets: ["latin"] });

export const zhFont = '"PingFang TC", "Noto Sans TC", sans-serif';
export const sans = `${franklin.fontFamily}, ${zhFont}`; // Vox 式無襯線標題
export const serif = `${playfair.fontFamily}, "Songti TC", serif`; // 剪報標題
export const hand = `${marker.fontFamily}, ${zhFont}`; // 手寫註記
export const typewriter = `${type.fontFamily}, ${zhFont}`; // 打字機標籤

// Vox 拼貼色：米色紙張＋黑墨＋螢光黃，點綴英文科網站的深藍與青綠
export const C = {
  paper: "#EFE8DA",
  paperDark: "#E2D8C3",
  ink: "#1B1B1B",
  yellow: "#FFD83D",
  red: "#E1372B",
  navy: "#1F3A68",
  teal: "#3BB3A9",
  sea: "#C9D6D8",
  land: "#F4EEE1",
  white: "#FFFFFF",
};

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
