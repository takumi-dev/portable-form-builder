# 로컬 검증 (개발자용)

[English](LOCAL.md) · [日本語](LOCAL.ja.md) · [简体中文](LOCAL.zh-Hans.md) · [繁體中文](LOCAL.zh-Hant.md) · 한국어 · [Español](LOCAL.es.md) · [Français](LOCAL.fr.md) · [Deutsch](LOCAL.de.md) · [Português (Brasil)](LOCAL.pt-BR.md)

## 편집기 보기

### 파일 및 미리보기

- `dist/collection.html?ui=ko`를 열어 사진 템플릿을 비교하세요.
- 편집기로 이동하는 링크를 사용하려면 index.html을 같은 폴더에 두세요.
- `dist/gallery.html?ui=ko`를 열면 데스크톱 편집기, 템플릿, 스마트폰 미리보기, 두 메일 모드, 메일 가이드, 내보내기 및 설치 가이드를 둘러볼 수 있습니다.
- 둘러보기에는 격리된 프레임을 사용합니다.
- 디자인을 편집, 내보내기 및 저장하려면 `dist/index.html?ui=ko`를 사용하세요.
- 상단 헤더에서 편집기 언어를 선택해도 양식 언어는 바뀌지 않습니다.
- 내장 런타임 컨트롤과 메시지는 별도로 설정한 양식 언어를 따르며 사용자가 작성한 텍스트는 자동 번역하지 않습니다.
- 설정, 설치 및 메일 가이드에서는 별도로 9개 언어 중 하나를 선택할 수 있습니다.
- `dist/setup-preview.html?ui=ko`의 예시 설정에는 실제 키가 없으며 비밀번호를 받지 않고 저장 및 메일 전송도 불가능합니다.

### 편집기 시작 및 중지

개발할 때만 Node.js, npm 및 unzip이 필요합니다. 브라우저 편집기 사용이나 내보낸 양식 설치에는 Node.js가 필요하지 않습니다.

- **전체 자동 검사 의존성 조건(현재 잠금 파일):** Node.js 22.x의 22.22.2 이상, 24.x의 24.15.0 이상 또는 26.0.0 이상. DOM 검사 의존성이 정하는 범위입니다.
- **실제 검증 버전:** Node 22.23.4 및 26.15.1(빌드, 모델·DOM 검사 및 사이트 생성). Node 22.18.0은 빌드와 모델 검사만 통과했으며 DOM 검사 의존성 조건을 충족하지 않습니다.
- CI는 PHP 버전별 검사에 Node 24를 사용하고, 별도로 Node 22 및 26에서도 빌드, 자동 검사 및 사이트 생성을 확인합니다. 특정 버전으로 고정할 필요는 없습니다.

새로 체크아웃한 저장소에서 다음 명령을 실행하세요.

```sh
npm ci
npm ci --prefix tests --ignore-scripts
npm test
npm run test:dom
docker compose up -d editor
```

- [편집기](http://127.0.0.1:4173/?ui=ko), [갤러리](http://127.0.0.1:4173/gallery.html?ui=ko) 또는 [설정 미리보기](http://127.0.0.1:4173/setup-preview.html?ui=ko)를 엽니다.
- `docker compose stop editor`로 로컬 편집기를 중지합니다.
- Docker에서 네트워크를 할당할 수 없는 경우 `python3 -m http.server 4173 --bind 127.0.0.1 --directory dist`를 대신 사용하세요.
- HTTP 포트는 루프백 주소에만 바인딩되며 dist 폴더만 제공합니다.

## 릴리스 검사 실행

- 위의 종속 항목과 정상적으로 동작하는 Docker Compose, 사용 중인 버전에 대응하는 Playwright 브라우저를 갖춘 개발용 컴퓨터를 사용하세요.
- 브라우저 설치 명령은 Playwright 버전마다 한 번 필요합니다.
- 컨테이너 이미지 및 브라우저를 새롭게 다운로드해야 하는 경우가 있습니다.

```sh
npx playwright install chromium firefox webkit
npm run verify:release
```

### 릴리스 검사 범위

- 이 명령은 편집기 빌드, 프로젝트 파일 검사, 새 시험용 ZIP 생성, Compose 검사, 격리된 PHP CLI 및 HTTPS/SMTP 테스트 컨테이너 실행, 3가지 브라우저 엔진 실행과 84개 정적 ZIP의 두 화면 너비 검사를 수행합니다.
- 또한 아래의 nginx/FPM, PHP include, 제한적인 동시성, 프레임워크 및 WordPress의 시험 환경을 실행합니다.
- MySQL을 위해 사용 가능한 비공개 Docker 서브넷을 지정하고(예: 호스트 및 Docker 경로와 중복되지 않는지 확인한 후 `PORTABLE_TEST_SUBNET=10.254.240.0/24 npm run verify:release`), 필요한 MySQL 및 Apache 이미지를 먼저 캐시하세요.
- 실패하거나 건너뛴 단계가 하나라도 있으면 명령의 종료 코드는 0이 아닙니다.
- 독립적인 검사는 계속 실행합니다.
- `.tmp/verification.json`에는 단계 이름과 결과만 저장합니다.
- 브라우저 스크린샷은 `.tmp/screens/`에 저장됩니다.
- 필드 300개를 사용하는 브라우저 가져오기 및 ZIP 검사에서는 실행 시간과 크기도 기록합니다.
- 현재 실행에서 생성된 이미지만 사용하세요.
- `.tmp/`의 나머지는 외부에 공개하지 마세요.
- 임시 설정 키가 들어 있습니다.
- 검사 통과 후에도 화면 확인과 호스팅 및 메일 시험을 별도로 해야 합니다.

## PHP 내보내기 시험

```sh
docker compose --profile test run --rm verify-php
docker compose --profile test run --rm verify-http
# If the following subnet is free on your machine:
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-mysql.mjs
```

### PHP CLI 및 HTTPS 시험

- DOM 테스트는 이 단계 이전에 .tmp에 ZIP을 생성하고 압축을 풉니다.
- PHP 8.4 CLI 컨테이너에서는 이 내보내기를 읽어 PHP 파일의 문법을 확인하고, CSV 및 SQLite를 사용한 설정과 제출을 시뮬레이션하며, 두 가지 SMTP 암호화 옵션을 사용하여 메시지를 만들고 격리된 시험용 수신처에 로컬 메일을 전달합니다.
- 외부 메일 서비스에 연결하지 않습니다.
- 추가 verify-http 테스트 환경은 실제 ZIP을 HTTPS로 제공하며 인증서가 검증된 SMTP STARTTLS/SMTPS와 가상의 인증 정보를 사용해 로컬 메일 캡처를 시험합니다.
- 실제 공급자 또는 공개 엔드포인트는 사용하지 않습니다.
- 첫 실행에서 이미지를 가져오기 위해 네트워크 연결이 필요합니다.

### Docker 없이 시험

- Docker 없이 동일한 요청 테스트를 실행하려면 PHP 8.2 이상과 mbstring, fileinfo, 세션, pdo_sqlite, proc_open을 사용합니다.
- 저장소 루트에서 `php tests/requests.php`를 실행하세요.
- CLI 테스트는 개발용 컴퓨터에서만 실행합니다.
- 내보낸 양식은 proc_open이 필요하지 않습니다.
- HTTPS가 적용된 전용 시험용 호스트를 사용하여 [INSTALL.ko.md](INSTALL.ko.md)에 설명된 실제 설치 절차를 완료하세요.

## 화면 이미지 촬영

```sh
npm run screens
```

### 화면 이미지 출력

- 새 오프라인 Playwright 컨텍스트에서 메모리 응답을 사용하여 로컬 빌드를 표시합니다.
- editor.png, editor-ja.png, mobile.png, templates.png, beauty.png, add-template.png, apply-design.png, bookings-mobile.png, preview-mobile.png, button-style.png, export.png, export-mobile.png, install.png, mail-help.png, setup.png를 .tmp/screens에 생성합니다.
- 데스크톱과 스마트폰 너비에서 모든 썸네일의 영역을 확인합니다.
- macOS에서는 설치된 Chrome을 사용할 수 있습니다.
- 다른 플랫폼에서는 `npx playwright install chromium`으로 Playwright 브라우저를 먼저 설치하세요.
- 화면에 가상의 데이터만 사용하세요.
- 이 테스트는 개인 브라우저 프로필을 불러오지 않습니다.

## 호환성 및 제한된 동시성 추가 시험

`npm test && npm run test:dom`에서 생성한 새 시험용 ZIP을 사용하세요. 공개 엔드포인트는 노출하지 않습니다.

```sh
node scripts/verify-fpm.mjs
node scripts/prepare-frameworks.mjs
npm run browser:embeds
# WordPress needs cached wordpress:php8.3-apache, wordpress:cli-php8.3 and mariadb:10.11.
# Select an unused private subnet after inspecting host and Docker routes.
PORTABLE_TEST_SUBNET=10.254.240.0/24 node scripts/verify-wordpress.mjs
```

### nginx/FPM 및 제한된 동시성

- FPM 시험 환경은 캐시된 PHP 8.3.36 FPM 및 nginx:alpine 이미지, 전용 볼륨, 외부 네트워크가 없는 공유 루프백 네임스페이스를 사용합니다.
- 실제 HTTPS 설정과 제출, CSV, SQLite, 로컬 PHP 메일, 비공개 데이터 검사 및 URL 인코딩된 하위 폴더를 포함한 기존 페이지의 PHP include를 실행합니다.
- 제한된 동시성 검사는 접수 한도 10개에 대해 12개의 독립적인 쿠키 세션을 실행하여 수락 및 거부 결과를 확인하고 CSV/SQLite에 저장된 정확한 접수 기록 집합을 비교합니다.
- 최대 처리량 또는 부하 테스트는 아닙니다.

### 기존 페이지에 삽입

- 삽입 테스트에서는 namespace, inherit, shadow, iframe 각각에 대해 편집기로 실제 ZIP을 생성 및 압축 해제하고, 생성된 코드 조각을 일반 HTML 및 버전이 고정된 공식 Bootstrap 5.3.9/Tailwind 4.3.5 CSS 데이터에 적용하여 데스크톱과 스마트폰 너비에서 불러옵니다.
- 프레임워크 종속 항목은 시험용이며 .tmp/frameworks에 저장됩니다.
- 영역 넘침, 호스트 스타일, 중복 레이블 ID, 타이포그래피 상속 및 서로 독립적인 양식 2개의 제출을 확인하며 외부 API 수신처를 모의 구현합니다.
- 제한적으로 설치된 브라우저를 로컬에서 실행할 경우에만 `--system-chrome`을 사용하세요.

### WordPress

- WordPress는 일회용 내부 네트워크와 캐시된 WP-CLI로 만든 가상의 로컬 페이지를 사용합니다.
- 브라우저는 포트를 공개하지 않은 격리된 컨테이너 안에서 인증서를 검증하는 지속적인 CLI 전용 브리지를 통해 실제 HTTPS WordPress에서 생성한 HTML 및 자원을 읽습니다.
- WordPress 7.1.5 및 Twenty Twenty-Five를 대상으로 시험했습니다.
- 스크립트를 포함하는 사용자 정의 HTML 블록을 사용하려면 필터링되지 않은 HTML을 저장할 권한이 필요하므로 WordPress의 필터를 우회하기 위해 공개 역할을 변경하지 마세요.
- 정적 양식 삽입의 네 가지 방식은 HTTPS API를 모의 구현하여 시험하며 WordPress의 실제 PHP 저장을 시험하지는 않습니다.
- PHP 패키지를 사용하려면 호스트가 안전하고 쓰기 가능한 비공개 상위 디렉터리를 제공해야 합니다.
- 이러한 선택형 로컬 호환성 시험은 실제 WordPress 설치를 수정하지 않습니다.

## 공급자 수락 시험

- 전용 문서 루트를 갖춘 비공개 일회용 HTTPS 설치를 사용하세요.
- 해당 경로가 실제 운영 사이트의 별칭이 아닌지 확인하세요.
- 허가받은 주소와 공급자가 허용한 발신자만 사용합니다.

```sh
npm run build
node tests/prepare-delivery.mjs
```

### 시험용 내보내기 준비

- 두 번째 명령은 로컬 편집기를 실행해 응답 1개만 수집하는 서로 다른 ZIP 2개와 대응하는 비공개 키를 `.tmp/acceptance/`에 생성합니다.
- 어떤 것도 보내지 않습니다.
- 키 파일은 웹 서버에 두지 마세요.
- 파일명으로 시험의 용도를 구분합니다.
- 각 설정 마법사에서 로컬 메일 또는 SMTP를 선택하여 서로 독립적으로 시험하세요.

1. 시험 대상으로 정한 ZIP만 압축을 풉니다. 실제 사이트와 공개 디렉터리를 공유하지 않는 별도 시험용 설치에 배치하고 접근을 허가받은 사람으로 제한하세요.
2. 관리자 알림을 먼저 시험하려면 설정 시험 메일과 자동 응답을 비활성화한 상태로 유지합니다. 설정을 저장하고 허가받은 시험용 주소 및 가상 입력을 넣은 다음 확인 화면에서 한 번만 제출하세요. 설정 시험 메일은 별도 이메일입니다.
3. 받은편지함과 스팸함에서 제목의 시험용 표시를 찾으세요. 메일이 수신되지 않으면 재전송하지 말고 공급자의 로그 및 반송 결과를 검사하세요. 수신 메일 서버가 추가한 인증 헤더를 확인합니다.
4. 자동 응답을 별도로 시험하려면 새 시험 환경에서 Turnstile을 설정합니다. 수신자 및 회신 주소를 확인하고 두 통의 메시지를 예상하세요.
5. 완료한 후 전용 테스트 설치를 제거합니다. 관리자의 절차에 따라 관련 비공개 데이터와 인증 정보를 처리하세요. 저장소에 실제 이메일 원문, 키, 주소를 남겨 두지 마세요.

### 선택 사항: 오프라인 검사

- 선택적으로 오프라인 검사를 할 경우 실제 출력된 표시 및 수신 메일 시스템의 인증 서비스 ID로 `python3 tests/check-delivery.py MARKER RECEIVING_AUTH_SERVER_ID MESSAGE.eml`을 실행하세요.
- 자동 응답에는 두 메시지와 `--expect-reply`를, Reply-To를 활성화한 시험에는 `--expect-reply-to`를 사용합니다.
- 메시지별 역할, 인코딩 및 구조를 검사합니다.
- 서명은 검증하지 않고 일치하는 Authentication-Results 헤더를 요약합니다.
- 결과가 불명확하면 판정할 수 없습니다.
- 수신 위치, 표시된 인증 결과, 주소 정확성을 별도로 확인하세요.

## 언어 추가

- `src/ui-locales.ts`에 로캘과 그 언어의 이름을 등록합니다.
- 편집기 문자열, `src/dialog-locales.ts`의 대화상자 문자열 및 `src/runtime-locales.ts`의 내장 양식 메시지를 번역합니다.
- `FORM_LOCALES`와 `src/schema.mjs`/`src/schema.json`을 동기화하고, 작성된 레이블 및 템플릿 문구는 변경하지 마세요.
- README의 해당 언어판과 탐색 링크를 추가하고 `npm test`, `npm run test:dom`, `npm run browser`를 실행합니다.
- 설정 및 설치 가이드의 언어를 추가하려면 해당 번역도 별도로 준비해야 합니다.
