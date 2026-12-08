// 또오냥 핀볼의 공 그림(시제품, 2026-12-08): `시안\또오냥핀볼-공\최종\`의 9장(01~09)을 바꾸지 않고 그대로 넣었다(assets/balls/NN.png).
// 바탕은 힌콕 핀볼의 공 코드(src/hinqocBall.ts)이고, 바뀐 점은 아래와 같다.
// - 공마다 9장 중 하나를 무작위로 고른다(사용자가 규칙을 따로 정하지 않아 기본값, 디자인 대화 안내). 한 번 고른 이름은 새로 고칠 때까지 같은 공이다.
// - 공 뒤 후광(빛)은 넣지 않는다(사용자 "공 뒤에 후광 누가 넣으래?"). 경기장·이름표·당첨 상자 모두.
// - 그림이 1000~1109px 크기라, 한 번만 256px로 부드럽게 줄여 두고 그 그림을 쓴다(원본 파일은 그대로).
// 또오냥 그림은 스트리머 그림이라 MIT 대상이 아니다. 이 사이트 밖으로 재배포하지 않는다(NOTICE.md).

/** 경기 중 공 그림을 실제 공 크기의 몇 배로 그릴지(힌콕과 같은 0.85배, 충돌 크기·물리는 그대로) */
export const BALL_ART_SCALE = 0.85;

/** 또오냥 공 9장(1개월, 2개월, 2개월-껍질벗은, 3개월, 6개월, 6개월-껍질벗은, 9개월, 9개월-껍질벗은, 12개월) */
const BALL_URLS = [
  new URL('../assets/balls/01.png', import.meta.url),
  new URL('../assets/balls/02.png', import.meta.url),
  new URL('../assets/balls/03.png', import.meta.url),
  new URL('../assets/balls/04.png', import.meta.url),
  new URL('../assets/balls/05.png', import.meta.url),
  new URL('../assets/balls/06.png', import.meta.url),
  new URL('../assets/balls/07.png', import.meta.url),
  new URL('../assets/balls/08.png', import.meta.url),
  new URL('../assets/balls/09.png', import.meta.url),
].map(String);
const BALL_NAMES = ['1개월', '2개월', '2개월-껍질벗은', '3개월', '6개월', '6개월-껍질벗은', '9개월', '9개월-껍질벗은', '12개월'];
/** 이름표에 쓰는 공(9개월-껍질벗은, 사이트색 시안의 이름표와 같은 그림) */
const BRAND_INDEX = 7;
const LOAD_TIMEOUT_MS = 6000;
const PREPARED_SIZE = 256;

function loadImage(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    let done = false;
    const finish = (value: HTMLImageElement | null) => {
      if (done) return;
      done = true;
      resolve(value);
    };
    const timer = setTimeout(() => finish(null), LOAD_TIMEOUT_MS);
    img.onload = () => {
      clearTimeout(timer);
      finish(img.naturalWidth > 0 ? img : null);
    };
    img.onerror = () => {
      clearTimeout(timer);
      finish(null);
    };
    img.src = url;
  });
}

/** 큰 그림을 절반씩 부드럽게 줄여 256px 그림으로 만든다(한 번에 줄이면 거칠어져서) */
function prepare(img: HTMLImageElement): HTMLCanvasElement {
  let source: CanvasImageSource = img;
  let size = Math.max(img.naturalWidth, img.naturalHeight);
  while (size / 2 >= PREPARED_SIZE) {
    const half = Math.round(size / 2);
    const step = document.createElement('canvas');
    step.width = step.height = half;
    const stepCtx = step.getContext('2d') as CanvasRenderingContext2D;
    stepCtx.imageSmoothingEnabled = true;
    stepCtx.imageSmoothingQuality = 'high';
    stepCtx.drawImage(source, 0, 0, half, half);
    source = step;
    size = half;
  }
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = PREPARED_SIZE;
  const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, PREPARED_SIZE, PREPARED_SIZE);
  return canvas;
}

let skins: HTMLCanvasElement[] = [];
let loading: Promise<HTMLCanvasElement[]> | null = null;
const picked = new Map<string, number>();

/** 9장을 한 번만 불러와 준비한다. 못 불러온 그림은 빼고, 하나도 없으면 기본 공(색 동그라미)으로 그린다 */
export function loadToonyangBalls(): Promise<HTMLCanvasElement[]> {
  if (typeof document === 'undefined') return Promise.resolve([]);
  if (!loading) {
    loading = (async () => {
      const images = await Promise.all(BALL_URLS.map(loadImage));
      skins = images.filter((img): img is HTMLImageElement => img !== null).map(prepare);
      return skins;
    })();
  }
  return loading;
}

export function getToonyangBalls(): HTMLCanvasElement[] {
  return skins;
}

/** 이름마다 9장 중 하나를 무작위로 정해 둔다(같은 이름은 새로 고칠 때까지 같은 공). 아직 못 불러왔으면 undefined */
export function getToonyangBall(name: string): HTMLCanvasElement | undefined {
  if (skins.length === 0) return undefined;
  let index = picked.get(name);
  if (index === undefined) {
    index = Math.floor(Math.random() * skins.length);
    picked.set(name, index);
  }
  return skins[index % skins.length];
}

/** 또오냥 공 그림인지 */
export function isToonyangBall(image: unknown): boolean {
  return image instanceof HTMLCanvasElement && skins.includes(image);
}

/** 이름표용 공 그림 주소 */
export function toonyangBrandUrl(): string {
  return BALL_URLS[BRAND_INDEX];
}

// 시제품 확인용: 브라우저 콘솔에서 공 목록과 이름별 공을 볼 수 있게 열어 둔다
(globalThis as any).__toonyangBalls = {
  list: getToonyangBalls,
  names: () => BALL_NAMES,
  of: getToonyangBall,
  picked: () => [...picked.entries()],
};
