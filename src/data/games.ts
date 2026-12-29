import type { ImageMetadata } from 'astro';
import type { Lang } from './site';
import cozyCatCafeIcon from '../assets/games/cozy_cat_cafe.png';
import enMerge from '../assets/games/cozy-cat-cafe/en_merge.png';
import enRequest from '../assets/games/cozy-cat-cafe/en_request.png';
import enCollection from '../assets/games/cozy-cat-cafe/en_collection.png';
import enField from '../assets/games/cozy-cat-cafe/en_field.png';
import koMerge from '../assets/games/cozy-cat-cafe/ko_merge.png';
import koRequest from '../assets/games/cozy-cat-cafe/ko_request.png';
import koCollection from '../assets/games/cozy-cat-cafe/ko_collection.png';
import koField from '../assets/games/cozy-cat-cafe/ko_field.png';
import jaMerge from '../assets/games/cozy-cat-cafe/ja_merge.png';
import jaRequest from '../assets/games/cozy-cat-cafe/ja_request.png';
import jaCollection from '../assets/games/cozy-cat-cafe/ja_collection.png';
import jaField from '../assets/games/cozy-cat-cafe/ja_field.png';

export interface Game {
  slug: string;
  name: Record<Lang, string>;
  /** 이름 아래 한 줄 */
  tagline: Record<Lang, string>;
  /** 정사각형 앱 아이콘. src/assets/games/에 둔다 */
  icon: ImageMetadata;
  /** 게임 페이지의 화면 사진. 언어마다 같은 순서로 */
  shots: Record<Lang, ImageMetadata[]>;
  /** 게임 페이지의 짧은 소개. 스토어 소개 글과 같은 내용으로 */
  features: Record<Lang, { title: string; text: string }[]>;
  /** 스토어 주소. 올린 스토어만 적는다 */
  stores: { android?: string; ios?: string };
  /** 홈에 크게 보일 게임(가장 잘나가는 게임). 하나에만 true. 없으면 목록의 첫 게임 */
  featured?: boolean;
}

// 게임을 더할 때: 여기에 항목 하나, src/assets/games/에 아이콘 하나와 <slug>/ 폴더에 화면 사진.
// slug는 게임 페이지 주소(/games/<slug>/)가 된다. 명함 QR에 인쇄한 주소라 cozy-cat-cafe는 바꾸지 않는다.
export const GAMES: Game[] = [
  {
    slug: 'cozy-cat-cafe',
    name: { en: 'Cozy Cat Café', ko: '포근한 고양이 카페', ja: 'ほっこりねこカフェ' },
    tagline: {
      en: 'Merge and collect 50 cats',
      ko: '50종을 모으는 방치형 합치기 게임',
      ja: 'ねこを重ねて全50種類を集める放置ゲーム',
    },
    icon: cozyCatCafeIcon,
    shots: {
      en: [enMerge, enRequest, enCollection, enField],
      ko: [koMerge, koRequest, koCollection, koField],
      ja: [jaMerge, jaRequest, jaCollection, jaField],
    },
    features: {
      en: [
        { title: 'What will they become?', text: 'Drag a cat onto another of the same kind, and the next cat appears.' },
        { title: 'Fill your cat collection', text: 'From Dumpling to Jellyfish, there are 50 kinds of cats to meet.' },
        { title: 'Send cats to new homes', text: 'Find the cat each guest is looking for. They’re happy to wait, so take your time.' },
      ],
      ko: [
        { title: '합치면 무엇이 될까?', text: '같은 고양이끼리 합치면 다음 고양이가 나타나요.' },
        { title: '도감을 채우는 재미', text: '만두냥, 식빵냥, 해파리냥… 모두 50종을 만나 보세요.' },
        { title: '손님에게 입양 보내기', text: '손님이 찾는 고양이를 보내 주세요. 기다려 주니 천천히 해도 돼요.' },
      ],
      ja: [
        { title: '重ねたら何になる？', text: '同じねこを重ねると、次のねこが登場します。' },
        { title: 'ねこ図鑑を埋めよう', text: 'ギョウザニャン、トーストネコ、クラゲニャン…全部で50種類！' },
        { title: 'ねこを新しい家族のもとへ', text: 'お客さんが探している子を送り出そう。待ってくれるので、自分のペースで遊べます。' },
      ],
    },
    stores: {
      android: 'https://play.google.com/store/apps/details?id=com.furdice.catmerge',
      ios: 'https://apps.apple.com/app/id6845522458',
    },
    featured: true,
  },
];

export const FEATURED_GAME: Game | undefined = GAMES.find((g) => g.featured) ?? GAMES[0];

/** 게임이 하나뿐이면 홈의 대표 게임 자리로 충분하므로 메뉴와 목록 페이지 링크를 숨긴다. */
export const SHOW_GAMES_PAGE: boolean = GAMES.length >= 2;
