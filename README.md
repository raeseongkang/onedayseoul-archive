# Oneday Seoul — 정적 복구본

구글 드라이브 백업(`3. 백업·보관/onedayseoul`, 2022-04-22 기준)에서 원본 CSS·에셋·DB 공개 콘텐츠를 추출해 서버/DB 없이 바로 열 수 있는 정적 웹사이트로 복구한 아카이브입니다.

## 복구 범위
- **메인 페이지 (`index.html`)**: 원본 히어로 슬라이드쇼(`s1~s3.jpg`), 원본 그리드 레이아웃, 클라이언트 키워드 검색·상태 필터, 하단 배너(`o3-2.jpg`), 푸터
- **프로그램 상세 (`program/*.html`)**: 총 **29개** (Active 21 + Coming Soon 4 + Archived/Special 4, 테스트용 #981 제외) — 본문(`content`) + 실용 정보(`content_b`) + 가격/소요시간/출발지
- **소개 페이지**: `about-us.html`, `our-services.html`, `customize.html`, `terms-and-conditions.html`, `they-talk-about-us.html`, `brochure-zh.html`
- **보존 사진 갤러리 (`gallery.html`)**: 백업에 남아 있던 원본 사진 17장(`s1~s9.jpg`, `p1~p6.jpg`, `pmain.jpg`, `o3-2.jpg`)
- **제외 항목 (보안·개인정보 보호)**: 회원(`users`), 주문(`orders`), 결제(`payments`), 문의(`customizes`), 세션(`sessions`) 등 개인정보 테이블은 일절 포함하지 않았습니다.

## 미복구 항목 & 추후 사진 복원 방법
- 프로그램/본문에 연결된 외부 스토리지 사진 **249건**(`storage.onedayseoul.com` / `storage.ba-ton.kr`)은 백업 파일에 포함되지 않아 대체 카드로 표시됩니다.
- 추후 외장하드 등에서 `/app/storage/onedayseoul/` 이미지 원본을 찾으면 파일명을 그대로 **`assets/storage/`** 폴더에 복사해 넣기만 하면 HTML 수정 없이 모든 사진이 자동 복원됩니다. (필요한 파일 목록: `missing-images.txt`)

## 실행 / 배포
- **로컬 열람**: `index.html`을 브라우저로 바로 열거나, 이 폴더에서 `python3 -m http.server 8000` 실행 후 `http://localhost:8000` 접속
- **정적 호스팅 배포**: 이 폴더 전체를 Netlify Drop / Cloudflare Pages / GitHub Pages에 그대로 업로드
