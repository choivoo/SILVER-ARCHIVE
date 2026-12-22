# 콘텐츠 수정 안내

## 원칙

1. 근거 없는 숫자를 쓰지 않습니다. 모르면 `null`로 두면 화면에 "정보 확인 중"으로 나옵니다.
2. 모든 항목에 `ev(상태, [출처 id], 메모)`를 붙입니다.
3. 상태는 `official`, `verified`(독립된 출처 둘 이상), `community`, `estimated`, `unverified` 중에서 고릅니다. `verified`인데 출처가 하나면 검증이 실패합니다.
4. 게임 원화, 아이콘, 공략 글을 복사해 넣지 않습니다.

## 자주 하는 작업

| 할 일 | 고칠 파일 |
| --- | --- |
| 출처 추가 | `src/data/sources.ts` |
| 캐릭터 추가·수정 | `src/data/characters.ts` |
| 동기, 장비 | `src/data/motives.ts`, `src/data/equipment.ts` |
| 픽업, 쿠폰, 무료 보상 | `src/data/banners.ts` |
| 티어 변경 | `src/data/tiers.ts` (`tierMeta.history`에 이유를 남깁니다) |
| 파티, 사이클 | `src/data/teams.ts` |
| 보스, 구역, 금고, 퍼즐 | `src/data/world.ts` |
| 소식 | `src/data/updates.ts` |
| 공략 본문 | `content/guides/<slug>.mdx`와 `src/data/guides.ts` |

페이지, 검색, 사이트맵은 데이터에서 자동으로 만들어집니다. 고친 뒤 `npm run validate && npm run test`를 실행하세요.

## 새 버전이 나왔을 때

1. `src/data/sources.ts`의 `CHECKED_AT`과 `GAME_VERSION`을 바꿉니다. 이 값은 모든 항목에 적용되므로, 기존 항목을 실제로 다시 확인한 뒤에 바꿔야 합니다.
2. 픽업 시각은 서버 지역 시각(`startLocal`, `endLocal`)으로 적습니다. 진행, 예정, 종료는 자동으로 나뉩니다.
3. `versionComparisons`에는 두 버전 모두 근거가 있는 변화만 적습니다.

## 공식 공지 확인

`npm run check:official`은 등록된 공식 페이지가 바뀌었는지 비교해 `reports/official-check.md`를 만듭니다. 사이트 데이터는 자동으로 바꾸지 않습니다. 사람이 원문을 읽고 직접 수정합니다. 출처에 없는 새 공지 목록도 함께 적습니다. 프록시 뒤에서는 `NODE_USE_ENV_PROXY=1 npm run check:official`로 실행합니다.
