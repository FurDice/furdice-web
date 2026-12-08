import type { ImageMetadata } from 'astro';
import type { Lang } from './site';

export interface Game {
  slug: string;
  name: Record<Lang, string>;
  /** 이름 아래 한 줄 */
  tagline: Record<Lang, string>;
  /** 정사각형 앱 아이콘. src/assets/games/에 둔다 */
  icon: ImageMetadata;
  /** 스토어 주소. 올린 스토어만 적는다 */
  stores: { android?: string; ios?: string };
  /** 홈에 크게 보일 게임(가장 잘나가는 게임). 하나에만 true. 없으면 목록의 첫 게임 */
  featured?: boolean;
}

// 게임을 더할 때: 여기에 항목 하나, src/assets/games/에 아이콘 하나.
export const GAMES: Game[] = [];

export const FEATURED_GAME: Game | undefined = GAMES.find((g) => g.featured) ?? GAMES[0];

/** 게임이 하나뿐이면 홈의 대표 게임 자리로 충분하므로 메뉴와 목록 페이지 링크를 숨긴다. */
export const SHOW_GAMES_PAGE: boolean = GAMES.length >= 2;
