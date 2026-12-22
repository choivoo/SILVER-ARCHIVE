# 배포

정적 사이트라 `out/`을 올릴 수 있는 곳이면 어디든 됩니다. Netlify 무료 요금제에 맞춰 `netlify.toml`을 넣어 두었습니다.

## 현재 배포

- 주소: https://silver-archive-kr.netlify.app
- Netlify 프로젝트: `silver-archive-kr` (2026-12-22 첫 배포)
- 저장소와 연결하지 않고 소스를 직접 올렸습니다. 푸시해도 자동으로 다시 배포되지 않습니다. 자동 배포를 원하면 Netlify의 프로젝트 설정에서 이 저장소를 연결하세요.
- 환경 변수 `NEXT_PUBLIC_SITE_URL`에 위 주소를 넣어 두었습니다. 도메인을 바꾸면 함께 바꾸고 다시 배포하세요.

## Netlify에 새로 배포하기

1. Netlify에서 **Add new project → Import an existing project**로 이 저장소를 연결합니다. 기존 사이트를 덮어쓰지 않도록 새 프로젝트로 만드세요.
2. 빌드 명령과 폴더는 `netlify.toml`에서 자동으로 읽습니다.
3. 대표 주소는 Netlify가 주는 `URL` 값을 씁니다. 다른 도메인을 쓰려면 환경 변수 `NEXT_PUBLIC_SITE_URL`에 주소를 넣으세요. 표준 주소, 사이트맵, 공유 이미지 주소에 쓰입니다.

비밀 값은 필요하지 않습니다. `NEXT_PUBLIC_`으로 시작하는 값은 누구나 볼 수 있으니 비밀을 넣지 마세요.

## 배포 전 확인

`npm run verify`와 `npm run test:e2e -- --trace off`가 통과해야 합니다.

## 보안 헤더

`netlify.toml`에서 CSP, 프레임 차단, MIME 추측 차단을 설정합니다. Next.js 정적 페이지가 인라인 스크립트로 시작하기 때문에 `script-src`에 `unsafe-inline`이 들어 있습니다. 외부 스크립트는 막혀 있습니다.
