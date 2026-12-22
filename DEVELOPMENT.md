# 개발 안내

## 구성

Next.js(App Router, 정적 내보내기), React, TypeScript, Tailwind CSS v4, Radix UI, Zod, MDX를 씁니다.

```
content/guides/     공략 본문 (MDX)
src/app/            페이지
src/components/     공용 UI (ui/는 기본 부품)
src/features/       화면별 기능
src/data/           게임 데이터, 출처, 용어, 검증(validate.ts)
src/lib/            계산과 저장 로직 (UI 없음, 테스트 대상)
src/types/schema.ts 모든 데이터의 Zod 스키마와 타입
scripts/            데이터 검증, 공식 공지 확인, 공유 이미지 생성
tests/              unit(Vitest), e2e(Playwright)
```

## 알아 둘 규칙

- **정적 내보내기**라서 서버 기능(API 라우트, 미들웨어)을 쓸 수 없습니다. 쿼리 문자열은 `useQuery()`로 읽습니다.
- **시각과 저장소**는 서버 렌더에 없습니다. `useNow()`는 첫 렌더에서 `null`이고, `useMounted()`가 참이 된 뒤에 저장값을 보여 줍니다.
- **공유 주소**는 누구나 고칠 수 있습니다. 반드시 `decodeTeam`, `decodeRotation`, `decodeBuild`를 거칩니다.
- **새 사용자 데이터**를 추가하면 `src/lib/storage.ts`의 스키마에 기본값과 함께 넣습니다. 기존 필드의 뜻이나 모양을 바꾸면 `STORAGE_VERSION`을 올리고 `migrations`에 변환 함수를 추가합니다.

## 뽑기 확률 모델

공개된 값은 기본 확률, 상승 시작 회차(66), 확정 직전 확률, 확정 회차, 종합 확률입니다. 그 사이의 회차별 확률은 비공개라서 `base + (ceiling - base) * t^k`로 두고, 종합 확률이 공식 값과 같아지는 k를 이분 탐색으로 구합니다. 확률은 난수가 아니라 (획득 수, 누적 횟수) 상태의 정확한 분포로 계산합니다. 화면에는 단조 증가라는 사실만으로 정해지는 하한과 상한을 함께 표시합니다.

## 다국어 추가

데이터에 영어·일본어 이름 칸이 있고 용어는 `src/data/terms.ts`에 모여 있습니다. 화면 문구는 아직 컴포넌트 안에 한국어로 적혀 있어, 언어를 추가할 때는 문구를 사전으로 옮기고 `src/app/[locale]` 구조로 바꿔야 합니다.
