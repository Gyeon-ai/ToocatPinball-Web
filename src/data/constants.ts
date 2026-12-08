import type { ColorTheme } from '../types/ColorTheme';

export const initialZoom = 30;
export const canvasWidth = 1600;
export const canvasHeight = 900;
export const zoomThreshold = 5;
export const STUCK_DELAY = 5000;
export const UI_FONT_FAMILY = `'Pretendard Variable', Pretendard, 'Noto Sans KR', 'Malgun Gothic', 'Apple SD Gothic Neo', system-ui, sans-serif`;
// 오락실 도트 테마의 캔버스용 색과 글꼴(패널 쪽 값은 assets/style.scss의 :root). 또오냥 판 색 2번(2026-12-08)
export const DOT_LINE = '#8e82b4';
export const DOT_INK = '#0f0e14';
export const DOT_TEXT_SOFT = '#f4f4f4';
export const DOT_ACCENT = '#ffcd75';
export const DOT_RED = '#6e5aa8'; // 당첨 글자 그림자
export const NAME_FONT_FAMILY = `'Noto Sans KR', sans-serif`;
export const DOT_FONT_FAMILY = `'Galmuri11', 'Noto Sans KR', sans-serif`;
export const NUMBER_FONT_FAMILY = `'Press Start 2P', 'Galmuri11', monospace`;
export const WINNER_NAME_FONT_FAMILY = `'Do Hyeon', 'Noto Sans KR', sans-serif`;

export enum Skills {
  None,
  Impact,
}

export const Themes: Record<string, ColorTheme> = {
  light: {
    background: '#eee',
    marbleLightness: 50,
    marbleWinningBorder: 'black',
    skillColor: '#69c',
    coolTimeIndicator: '#999',
    entity: {
      box: {
        fill: '#226f92',
        outline: 'black',
        bloom: 'cyan',
        bloomRadius: 0,
      },
      circle: {
        fill: 'yellow',
        outline: '#ed7e11',
        bloom: 'yellow',
        bloomRadius: 0,
      },
      polyline: {
        fill: 'white',
        outline: 'black',
        bloom: 'cyan',
        bloomRadius: 0,
      },
    },
    rankStroke: 'black',
    minimapBackground: '#fefefe',
    minimapViewport: '#6699cc',

    winnerBackground: 'rgba(255, 255, 255, 0.5)',
    winnerOutline: 'black',
    winnerText: '#cccccc',
  },
  dark: {
    background: '#211e2b', // 또오냥 판 2번 "라벤더 밤 + 노른자"(2026-12-08): 보라 밤 경기장, 바·동그란 장애물은 노랑, 벽은 진보라
    marbleLightness: 75,
    marbleWinningBorder: 'white',
    skillColor: 'white',
    coolTimeIndicator: 'red',
    entity: {
      box: {
        fill: '#ffcd75',
        outline: '#ffcd75',
        bloom: '#ffcd75',
        bloomRadius: 15,
      },
      circle: {
        fill: '#ffcd75',
        outline: '#ffcd75',
        bloom: '#ffcd75',
        bloomRadius: 15,
      },
      polyline: {
        fill: '#9b7fe0',
        outline: '#9b7fe0',
        bloom: '#9b7fe0',
        bloomRadius: 22,
      },
    },
    rankStroke: '',
    minimapBackground: '#17161e',
    minimapViewport: 'white',
    winnerBackground: 'rgba(15, 14, 20, 0.9)',
    winnerOutline: '',
    winnerText: 'white',
  },
};
