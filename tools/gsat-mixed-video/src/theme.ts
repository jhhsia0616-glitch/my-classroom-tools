import { loadFont as loadFranklin } from "@remotion/google-fonts/LibreFranklin";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";
import { loadFont as loadType } from "@remotion/google-fonts/SpecialElite";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";

// 英文字體只載入拉丁字元；中文用 macOS 內建蘋方
const franklin = loadFranklin("normal", { weights: ["500", "800", "900"], subsets: ["latin"] });
const playfair = loadPlayfair("normal", { weights: ["700", "900"], subsets: ["latin"] });
const marker = loadMarker("normal", { weights: ["400"], subsets: ["latin"] });
const type = loadType("normal", { weights: ["400"], subsets: ["latin"] });
const caveat = loadCaveat("normal", { weights: ["700"], subsets: ["latin"] });

export const zhFont = '"PingFang TC", "Noto Sans TC", sans-serif';
export const sans = `${franklin.fontFamily}, ${zhFont}`;
export const serif = `${playfair.fontFamily}, "Songti TC", serif`;
export const hand = `${marker.fontFamily}, ${zhFont}`;
export const pen = `${caveat.fontFamily}, ${zhFont}`; // 學生手寫答案
export const typewriter = `${type.fontFamily}, ${zhFont}`;

// 紙張剪貼風＋題型攻略卡的珊瑚色
export const C = {
  paper: "#EFE8DA",
  paperDark: "#E2D8C3",
  ink: "#1B1B1B",
  yellow: "#FFD83D",
  red: "#E1372B",
  coral: "#F26B5B",
  navy: "#1F3A68",
  teal: "#3BB3A9",
  green: "#2E9E5B",
  white: "#FFFFFF",
  sea: "#C9D6D8",
  land: "#F4EEE1",
};

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
