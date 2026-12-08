// 또오냥 핀볼 이름표(왼쪽 위, 미니맵 위): 힌콕 핀볼의 이름표(src/hinqocBrand.ts)를 바탕으로 했다(2026-12-08).
// 글자는 '또오냥 핀볼'로 고정(주소 ?title= 바꾸기 없음). 그림은 또오냥 공 '9개월-껍질벗은'(사이트색 시안의 이름표와 같은 그림).
// 공 뒤 후광은 넣지 않는다(2026-12-08 사용자 "공 뒤에 후광 누가 넣으래?").
import { toonyangBrandUrl } from './toonyangBall';

/** 미니맵은 화면 폭 1280px보다 좁으면 비례해 줄어든다. 이름표도 같은 비율로 줄인다 */
function syncMinimapScale() {
  const scale = Math.min(1, window.innerWidth / 1280);
  document.documentElement.style.setProperty('--mm-scale', String(scale));
}

export function setupToonyangBrand() {
  if (typeof document === 'undefined') return;
  syncMinimapScale();
  window.addEventListener('resize', syncMinimapScale);
  document.documentElement.style.setProperty('--brand-ball', `url("${toonyangBrandUrl()}")`);
}
