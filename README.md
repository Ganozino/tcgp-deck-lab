# TCGP Deck Lab

포켓몬 카드 게임 포켓(**PTCG Pocket**)을 위한 **비공식 팬 메이드** 오프라인 PWA 웹앱입니다.

- **라이브**: https://ganozino.github.io/tcgp-deck-lab/
- 카드 도감(2,566종) 검색·필터
- 덱 빌더(20장) · 덱 후보 · 덱 QR 내보내기
- 미션 탭
- 한 번 열면 Service Worker가 앱을 캐시해 **오프라인에서도 그대로 열립니다.**

## 휴대폰에 앱처럼 설치

- **Android Chrome**: 주소를 연 뒤 메뉴(⋮) → **앱 설치** / **홈 화면에 추가**
- **iPhone Safari**: 공유(↑) → **홈 화면에 추가**

설치하면 주소창 없이 전체 화면(`standalone`)으로 열리고, 비행기 모드에서도 열립니다.

## 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 앱 화면 전체 (HTML + CSS + JS 한 파일) |
| `cards_data.js` | 카드 데이터 (`window.CARDS`) |
| `manifest.json` | PWA 매니페스트 |
| `sw.js` | Service Worker — 프리캐시 + 캐시 우선(페이지 이동은 네트워크 우선) |
| `icon-192.png` / `icon-512.png` | 앱 아이콘 (any) |
| `icon-512-maskable.png` | 앱 아이콘 (maskable) |
| `apple-touch-icon.png` | iOS 홈 화면 아이콘 |
| `.nojekyll` | GitHub Pages Jekyll 빌드 건너뜀 |

모든 경로가 상대 경로(`./`)라 하위 경로(`/tcgp-deck-lab/`)에서도 그대로 동작합니다.

## 로컬에서 열기

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

Service Worker(오프라인 캐시)는 `localhost` 또는 HTTPS에서만 동작합니다.

## 업데이트할 때

1. `index.html` 또는 `cards_data.js`를 수정합니다.
2. `sw.js`의 `CACHE_NAME` 버전을 올립니다 (`"tcgp-deck-lab-v1"` → `"tcgp-deck-lab-v2"`). 푸터의 `appVer`도 함께 올리면 좋습니다.
3. main 브랜치에 push하면 GitHub Pages가 자동으로 다시 배포합니다.

## 면책

비공식 팬 메이드 도구입니다. Nintendo, Creatures, GAME FREAK, The Pokémon Company, DeNA와 무관합니다.
포켓몬 및 관련 명칭·카드 정보의 권리는 각 권리자에게 있습니다.
