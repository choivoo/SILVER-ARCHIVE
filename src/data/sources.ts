import type { Evidence, Source, Status } from "@/types/schema";

export const CHECKED_AT = "2026-12-22";
export const GAME_VERSION = "1.0";

type Row = [id: string, title: string, publisher: string, url: string, type: Source["type"]];

const rows: Row[] = [
  ["official-ant-revenge", "「개미의 복수」 기간 한정 공연 안내", "실버 팰리스 공식 X (KO)", "https://x.com/SilverPalace_KO/status/2131573502213857612", "official"],
  ["official-furnace", "「그녀의 마음, 용광로」 기간 한정 독백 안내", "실버 팰리스 공식 X (KO)", "https://x.com/SilverPalace_KO/status/2131577282019942704", "official"],
  ["official-manual-1", "탐정 실전 매뉴얼 1", "실버 팰리스 공식 홈페이지", "https://silverpalace.elementagames.com/ko-kr/newsDetail?id=222", "official"],
  ["official-standard-monologue", "상설 독백 안내 (5성 동기 목록)", "실버 팰리스 공식 홈페이지", "https://silverpalace.elementagames.com/ko-kr/newsDetail?id=178", "official"],
  ["official-letter-376", "실버 스튜디오의 편지 (12월 19일)", "실버 팰리스 공식 홈페이지", "https://silverpalace.elementagames.com/en-us/newsDetail?id=376", "official"],
  ["ruliweb-letter", "실버 팰리스 스튜디오 편지 전재", "루리웹", "https://bbs.ruliweb.com/news/board/320108/read/2298736", "community"],
  ["gamey-letter", "출시 초기 불편 사과…뽑기 보상 확대 및 개선안 발표", "게임와이", "https://www.gamey.kr/news/articleView.html?idxno=3020472", "press"],
  ["gamey-tier", "'실버 팰리스' 등급(티어표)...리세마라 1티어는 누구?", "게임와이", "https://www.gamey.kr/news/articleView.html?idxno=3020407", "press"],
  ["gamey-stats", "'실버 팰리스' 여캐 15명 능력치", "게임와이", "https://www.gamey.kr/news/articleView.html?idxno=3020239", "press"],
  ["gamey-schedule", "첫 뽑기는 신데렐라, 3주 뒤 붉은 장미... 일정표", "게임와이", "https://www.gamey.kr/news/articleView.html?idxno=3020358", "press"],
  ["gamey-party", "힐러 빼면 딜이 준다?... 파티 조합 공식", "게임와이", "https://www.gamey.kr/news/articleView.html?idxno=3020483", "press"],
  ["gamey-epiphany", "40 찍었다면... 장비 말고 깨달음부터", "게임와이", "https://gamey.kr/news/articleView.html?idxno=3020484", "press"],
  ["gametoc-reroll", "리세마라 한 번에 30분? 추천하지 않습니다", "게임톡", "https://www.gametoc.co.kr/news/articleView.html?idxno=114003", "press"],
  ["gametoc-cinderella", "알프도 쉽게 이해하는 '신데렐라' 사용법", "게임톡", "https://www.gametoc.co.kr/news/articleView.html?idxno=114032", "press"],
  ["jkn-reroll", "실버 팰리스 리세마라, 무조건 반복할 필요 없다", "JKN", "https://news.jkn.co.kr/post/1165716", "press"],
  ["kazena-roster", "캐릭터 목록 — 등급·속성·클래스·역할", "kazena", "https://kazena.co.kr/silver-palace/characters", "database"],
  ["silpal-roster", "캐릭터 목록·한영일 이름", "silpal.gg", "https://silpal.gg/ko/characters/", "database"],
  ["namu-system", "실버 팰리스/시스템", "나무위키", "https://namu.wiki/w/%EC%8B%A4%EB%B2%84%20%ED%8C%B0%EB%A6%AC%EC%8A%A4/%EC%8B%9C%EC%8A%A4%ED%85%9C", "wiki"],
  ["namu-characters", "실버 팰리스/플레이어블 캐릭터", "나무위키", "https://namu.wiki/w/%EC%8B%A4%EB%B2%84%20%ED%8C%B0%EB%A6%AC%EC%8A%A4/%ED%94%8C%EB%A0%88%EC%9D%B4%EC%96%B4%EB%B8%94%20%EC%BA%90%EB%A6%AD%ED%84%B0", "wiki"],
  ["namu-cinderella", "신데렐라(실버 팰리스)", "나무위키", "https://namu.wiki/w/%EC%8B%A0%EB%8D%B0%EB%A0%90%EB%9D%BC(%EC%8B%A4%EB%B2%84%20%ED%8C%B0%EB%A6%AC%EC%8A%A4)", "wiki"],
  ["begchi-motives", "동기 추천 (캐릭터별 5성·4성)", "비공식센터", "https://begchi.com/38248", "community"],
  ["begchi-standard", "상시 5성 무기 목록 및 획득 방법", "비공식센터", "https://begchi.com/34482", "community"],
  ["begchi-tinsley", "틴슬리 세팅 (장비, 깨달음, 촉매제)", "비공식센터", "https://begchi.com/37377", "community"],
  ["spt-ko", "캐릭터 빌드·동기 데이터 (한국어)", "silverpalacetools.com", "https://silverpalacetools.com/ko/characters/gucia", "database"],
  ["spcalc-susan", "수잔 빌드·추천 조합", "silverpalacecalc.com", "https://silverpalacecalc.com/ko/characters/susan/", "database"],
  ["warkingmom-detective", "탐정 공략 — 조합·사이클·무기", "warkingmom", "https://game.warkingmom.com/entry/%EC%8B%A4%EB%B2%84-%ED%8C%B0%EB%A6%AC%EC%8A%A4-%ED%83%90%EC%A0%95-%EC%A3%BC%EC%9D%B8%EA%B3%B5-%EA%B3%B5%EB%9E%B5-%EA%B0%80%EC%9D%B4%EB%93%9C-%EC%A1%B0%ED%95%A9-%EC%82%AC%EC%9D%B4%ED%81%B4-%EB%AC%B4%EA%B8%B0-%EB%8F%8C%ED%8C%8C-%EC%84%B8%ED%8C%85", "community"],
  ["allthings-roster", "All Characters With Rarity, Element and Role", "AllThings.How", "https://allthings.how/silver-palace-all-characters-with-rarity-element-and-role/", "press"],
  ["allthings-teams", "All 13 Team Comps the Game Suggests", "AllThings.How", "https://allthings.how/silver-palace-best-teams-all-13-team-comps-the-game-suggests/", "press"],
  ["allthings-time", "Server Time Is UTC+8: Daily and Weekly Resets", "AllThings.How", "https://allthings.how/silver-palace-server-time-is-utc-8-when-the-daily-and-weekly-resets-hit/", "press"],
  ["allthings-crisis", "Crisis Level Explained", "AllThings.How", "https://allthings.how/silver-palace-crisis-level-explained-and-how-to-raise-it/", "press"],
  ["allthings-motives", "Motive Tier List and Best Motive per Partner", "AllThings.How", "https://allthings.how/silver-palace-motive-tier-list/", "press"],
  ["roonby-teams", "All 13 Suggested Teams", "Roonby", "https://roonby.com/2026/12/14/silver-palace-best-team-comps-guide-all-13-suggested-teams-and-how-to-build-your-own/", "press"],
  ["gmtreks-teams", "All 13 Suggested Team Comps Explained", "GameTrek", "https://gmtreks.com/silver-palace/page/01M9Z3MW2X5Y3VNTYHTDZD2MNK", "database"],
  ["gmtreks-sets", "All 16 Implement Sets", "GameTrek", "https://gmtreks.com/silver-palace/page/01M9YEEQRK1BWPB6JQYNK109H3", "database"],
  ["gmtreks-boosters", "Vulnerability, Execution and Resonance", "GameTrek", "https://gmtreks.com/silver-palace/page/01M9YQ5W1GTQYGHB0A90B9S66C", "database"],
  ["gmtreks-4star", "캐릭터 빌드·4성 가이드", "GameTrek", "https://gmtreks.com/silver-palace/page/01M9YDM156TWNFBF7KQEGRW9NP", "database"],
  ["gmtreks-bosses", "All Bosses Database", "GameTrek", "https://gmtreks.com/silver-palace/page/01M9YE639D3BTFEX95G67FJM29", "database"],
  ["gmtreks-motives", "4-Star Motives Guide", "GameTrek", "https://gmtreks.com/silver-palace/page/01M9YNCPCYJEPM5XZZNQNA4QF8", "database"],
  ["game8-motives", "Best Weapons and Motives", "Game8", "https://game8.co/games/Silver-Palace/archives/649904", "press"],
  ["game8-implements", "Best Implements", "Game8", "https://game8.co/games/Silver-Palace/archives/652966", "press"],
  ["game8-rex", "Rex Best Build and Teams", "Game8", "https://game8.co/games/Silver-Palace/archives/649920", "press"],
  ["game8-safes", "All Challenger's Lockbox Locations", "Game8", "https://game8.co/games/Silver-Palace/archives/651361", "press"],
  ["game8-dailies", "Dailies Guide", "Game8", "https://game8.co/games/Silver-Palace/archives/649906", "press"],
  ["game8-jp", "【白銀の城】キャラ一覧と評価", "ゲームエイト", "https://game8.jp/silverpalace/847928", "press"],
  ["gamerant-safes", "All Safe Codes (Complete List)", "Game Rant", "https://gamerant.com/silver-palace-all-safe-codes-challenger-lockbox/", "press"],
  ["gamerant-rex", "Best Rex Team", "Game Rant", "https://gamerant.com/silver-palace-best-rex-team/", "press"],
  ["theclick-boutique", "Boutique Safe Codes", "The Click", "https://www.theclick.gg/silver-palace-boutique-safe-codes/", "press"],
  ["spb-riverside", "Riverside: All Mini Enigma & Borough Blitz", "silverpalacebuild.com", "https://www.silverpalacebuild.com/guides/riverside-exploration", "database"],
  ["spb-gacha", "Gacha System: Pity, 50/50, Rates", "silverpalacebuild.com", "https://www.silverpalacebuild.com/guides/gacha-system", "database"],
  ["spb-builds", "Character build pages 1.0", "silverpalacebuild.com", "https://www.silverpalacebuild.com/characters/cinderella/build", "database"],
  ["spb-materials", "Character material pages 1.0", "silverpalacebuild.com", "https://www.silverpalacebuild.com/characters/cinderella/materials", "database"],
  ["spb-progression", "Character Progression: Leveling & Ascension", "silverpalacebuild.com", "https://www.silverpalacebuild.com/guides/character-progression", "database"],
  ["spmeta-gacha", "Rates, pity and who to pull", "silverpalacemeta.com", "https://www.silverpalacemeta.com/guides/gacha", "database"],
  ["spmeta-calendar", "Version calendar: every banner and event date", "silverpalacemeta.com", "https://www.silverpalacemeta.com/blog/silver-palace-version-calendar", "database"],
  ["spmeta-districts", "Locations: every district in Silvernia", "silverpalacemeta.com", "https://www.silverpalacemeta.com/districts", "database"],
  ["spmeta-codes", "Codes: all active redeem codes", "silverpalacemeta.com", "https://www.silverpalacemeta.com/codes", "database"],
  ["tooltip-leveling", "Max Level: 478 Books, 1.5M Ounces to Level 80", "tooltip.gg", "https://tooltip.gg/silver-palace/guides/leveling/", "database"],
  ["spinfo-ascension", "Ascension Guide: Lv. 1-80", "silverpalaceinfo.com", "https://silverpalaceinfo.com/blog/silver-palace-ascension-materials-farming-routes", "database"],
  ["spinfo-bosses", "Boss Guide: All 10 Bosses, Parries & HP Data", "silverpalaceinfo.com", "https://silverpalaceinfo.com/blog/silver-palace-boss-guide-vita-et-mors-medallion-knight", "database"],
  ["spinfo-motives", "Motives Database (1.0)", "silverpalaceinfo.com", "https://silverpalaceinfo.com/motives", "database"],
  ["splab-vitality", "Vitality (240) & Free Time (300) Timer", "silverpalacelab.com", "https://silverpalacelab.com/vitality-timer/", "database"],
  ["spwiki-time", "Server Time & Daily Reset Timer", "silver-palace-wiki.com", "https://silver-palace-wiki.com/release-time/", "database"],
  ["hakugin-formula", "Damage formula", "hakugincalc.com", "https://hakugincalc.com/en/keisanshiki/", "community"],
  ["hideout-stats", "Character Build & Guide (base stats)", "Hideout Gacha", "https://www.hideoutgacha.com/games/silver-palace/character-information/rex", "database"],
  ["kaiden-stats", "Skills & Stats", "kaiden.gg", "https://www.kaiden.gg/silver-palace/characters/alf-1004/", "database"],
  ["icy-morgane", "캐릭터 가이드 (모르가네·그림·퍼소·알프)", "Icy Veins", "https://www.icy-veins.com/silver-palace/morgane-guide-best-builds", "press"],
  ["icy-banners", "Current and Next Banner Schedule", "Icy Veins", "https://www.icy-veins.com/silver-palace/banners", "press"],
  ["prydwen-chars", "Character Build and Guide", "Prydwen", "https://www.prydwen.gg/silver-palace/characters/gratia", "database"],
  ["mobalytics-motives", "Motives Guide", "Mobalytics", "https://mobalytics.gg/gamebase/guides/silver-palace-motives", "press"],
  ["hako-motives", "Best Motive for Every Character", "hakosilverpalace.com", "https://hakosilverpalace.com/motive-guide", "database"],
  ["gamsgo-redrose", "Red Rose Build", "GamsGo", "https://www.gamsgo.com/blog/silver-palace-red-rose", "community"],
  ["animon-letter", "Developer Letter: Free 5-Star, Pity Rates", "Animon Life", "https://www.animonlifeofficial.com/animon-hub/silver-palace-developer-letter-december-2026", "press"],
  ["gamingonphone-combat", "A complete guide to Combat", "GamingonPhone", "https://gamingonphone.com/guides/silver-palace-a-complete-guide-to-combat-stun-resonance-and-tactical-assaults/", "press"],
  ["gamingonphone-rewards", "Launch rewards, codes, free pulls", "GamingonPhone", "https://gamingonphone.com/news/silver-palace-launch-rewards-free-pulls/", "press"],
  ["wiki-cinderella-cbt2", "Cinderella Kit (CBT2 배율)", "silverpalace-wiki.wiki", "https://www.silverpalace-wiki.wiki/characters/cinderella", "database"],
  ["froggy-dailies", "Daily / weekly checklist", "FroGGy (X)", "https://x.com/FroGGyNTE/status/2132994505011761587", "community"],
];

export const sources: Source[] = rows.map(([id, title, publisher, url, type]) => ({
  id, title, publisher, url, type,
  access: "excerpt",
  checkedAt: CHECKED_AT,
  gameVersion: GAME_VERSION,
}));

export const sourceById = new Map(sources.map((s) => [s.id, s]));

/** 근거 객체 생성기 */
export function ev(status: Status, ids: string[], note?: string): Evidence {
  return { status, sources: ids, checkedAt: CHECKED_AT, gameVersion: GAME_VERSION, ...(note ? { note } : {}) };
}
