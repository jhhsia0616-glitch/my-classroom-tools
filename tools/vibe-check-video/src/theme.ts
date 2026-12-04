import { loadFont } from "@remotion/google-fonts/Montserrat";

// 英文標題字體（Google Fonts，只載入拉丁字元，檔案小）
const montserrat = loadFont("normal", {
  weights: ["600", "800"],
  subsets: ["latin"],
});

// 中文用 macOS 內建的蘋方，不必另外下載字型
export const zhFont = '"PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif';
export const enFont = `${montserrat.fontFamily}, ${zhFont}`;

// 與英文科網站一致的深藍主色
export const colors = {
  navy: "#1F3A68",
  navyDeep: "#12233F",
  gold: "#F2B705",
  coral: "#F26B5B",
  teal: "#3BB3A9",
  light: "#F5F7FB",
  white: "#FFFFFF",
};

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
