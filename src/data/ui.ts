import type { Lang } from './site';

const ui = {
  en: {
    'nav.home': 'Home',
    'nav.games': 'Games',
    'nav.privacy': 'Privacy Policy',
    'skip': 'Skip to content',
    'lang.label': 'Language',

    'home.title': 'FurDice — We make cute games',
    'home.description': 'FurDice makes cute mobile games.',
    'home.headline1': 'We make',
    'home.headline2': 'cute games.',
    'home.comingSoon': 'Cat game coming soon',
    'home.heroAlt': 'Cats tumbling out of a box',
    'home.aboutGame': 'About this game',
    'home.allGames': 'All games',

    'games.title': 'Games',
    'games.description': 'All games by FurDice.',
    'game.shots': 'Screenshots',
    'store.android': 'Get it on Google Play',
    'store.ios': 'Download on the App Store',

    'privacy.title': 'Privacy Policy',
    'privacy.description': 'How FurDice games handle your information.',
    'privacy.effective': 'Last updated',
    'privacy.toc': 'Contents',

    'notfound.title': 'Page not found',
    'notfound.home': 'Go to the home page',
  },
  ko: {
    'nav.home': '홈',
    'nav.games': '게임',
    'nav.privacy': '개인정보 처리방침',
    'skip': '본문으로 건너뛰기',
    'lang.label': '언어',

    'home.title': 'FurDice — 귀여운 게임을 만듭니다',
    'home.description': 'FurDice는 귀여운 모바일 게임을 만듭니다.',
    'home.headline1': '귀여운 게임을',
    'home.headline2': '만듭니다.',
    'home.comingSoon': '고양이 게임 준비 중',
    'home.heroAlt': '상자에서 쏟아져 나오는 고양이들',
    'home.aboutGame': '게임 소개 보기',
    'home.allGames': '게임 전체 보기',

    'games.title': '게임',
    'games.description': 'FurDice의 모든 게임.',
    'game.shots': '게임 화면',
    'store.android': 'Google Play에서 다운로드',
    'store.ios': 'App Store에서 다운로드',

    'privacy.title': '개인정보 처리방침',
    'privacy.description': 'FurDice 게임이 정보를 어떻게 다루는지 안내합니다.',
    'privacy.effective': '시행일',
    'privacy.toc': '목차',

    'notfound.title': '페이지를 찾을 수 없습니다',
    'notfound.home': '홈으로 가기',
  },
  ja: {
    'nav.home': 'ホーム',
    'nav.games': 'ゲーム',
    'nav.privacy': 'プライバシーポリシー',
    'skip': '本文へスキップ',
    'lang.label': '言語',

    'home.title': 'FurDice — かわいいゲームを作っています',
    'home.description': 'FurDiceは、かわいいモバイルゲームを作っています。',
    'home.headline1': 'かわいいゲームを',
    'home.headline2': '作っています。',
    'home.comingSoon': 'ねこゲーム準備中',
    'home.heroAlt': '箱からあふれ出すねこたち',
    'home.aboutGame': 'ゲーム紹介を見る',
    'home.allGames': 'すべてのゲーム',

    'games.title': 'ゲーム',
    'games.description': 'FurDiceのすべてのゲーム。',
    'game.shots': 'ゲーム画面',
    'store.android': 'Google Playで手に入れよう',
    'store.ios': 'App Storeからダウンロード',

    'privacy.title': 'プライバシーポリシー',
    'privacy.description': 'FurDiceのゲームにおける情報の取り扱いについて。',
    'privacy.effective': '最終更新日',
    'privacy.toc': '目次',

    'notfound.title': 'ページが見つかりません',
    'notfound.home': 'ホームへ戻る',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key] ?? ui.en[key];
}
