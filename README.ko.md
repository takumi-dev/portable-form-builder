# Portable Form Builder

[English](README.md) · [日本語](README.ja.md) · [简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · 한국어 · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md)

**[온라인 데모에서 지금 양식 만들기](https://takumi-dev.github.io/portable-form-builder/?ui=ko)**

[공식 사이트](https://takumi-dev.github.io/portable-form-builder/site/?lang=ko) · [웹사이트에 삽입한 양식 체험](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=ko) · [그림으로 보는 사용 안내서](https://takumi-dev.github.io/portable-form-builder/site/guide/ko.html)

디자인을 선택하고 질문, 배치, 색상을 바꾼 후 만든 양식을 설치용 ZIP 파일로 내려받을 수 있습니다. 실제로 사용할 수 있는 온라인 제작 도구입니다. 회원 가입, 프로그램 설치, 로컬 빌드 과정이 필요하지 않습니다. 내보내기만으로 양식이 공개되지 않으므로 원하는 서버에 직접 설치할 수 있습니다.

**자유롭게 디자인하고, 전체를 내보내고, 직접 호스팅하세요.**

브라우저에서 문의, 예약, 신청 및 여러 단계의 설문을 만들 수 있습니다. 나중에 편집할 수 있는 파일로 보관할 수 있으며 내보내기 횟수 제한이나 브랜드 강제 표시가 없습니다. 방문자의 응답은 직접 관리하는 호스팅 서버에 저장합니다.

## 내 컴퓨터에서 편집기 사용하기 (다운로드 버전)

온라인 버전 대신 자신의 컴퓨터에 받아 편집기를 사용할 수 있습니다.

1. [바로 사용할 수 있는 ZIP 파일을 다운로드](https://takumi-dev.github.io/portable-form-builder/portable-form-builder.zip)합니다.
2. 다운로드한 ZIP 파일의 압축을 풉니다.
3. 압축을 푼 폴더에서 `index.html`을 더블 클릭해 브라우저로 엽니다.

Node.js나 npm을 설치하거나 명령어를 입력할 필요가 없습니다. 이 ZIP은 편집기 자체입니다. 제작한 양식의 설치용 ZIP은 편집기의 **내보내기**에서 별도로 다운로드합니다.

## 할 수 있는 일

- **자유롭게 디자인하세요.** 질문, 배치, 간격, 색상, 글꼴 및 모바일 화면을 조정합니다. 84개 디자인을 이용하거나 [나만의 템플릿을 추가·가져오기·저장](https://takumi-dev.github.io/portable-form-builder/site/templates/ko.html)하여 재사용할 수 있습니다.
- **기존 홈페이지에서 사용하세요.** 만든 양식의 파일을 내려받아 자신의 사이트에 업로드하거나 기존 페이지 안에 삽입할 수 있습니다. 기존 홈페이지를 덮어쓰지 않습니다. [양식 제작 및 설치 안내](https://takumi-dev.github.io/portable-form-builder/site/install/ko.html).
- **데이터를 직접 관리하세요.** 설치한 양식의 응답을 메일로 받거나 MySQL 데이터베이스, CSV 파일, SQLite에 저장할 수 있습니다. 직접 관리하는 서버에 설치하는 방식이므로 보안 설정을 올바르게 적용해 데이터를 관리할 수 있습니다.
- 응답에 따라 나타나는 질문, 자동 계산, 확인 화면, 첨부 파일 및 메일 알림을 지원하며 내보내기 횟수에 제한이 없습니다.
- 편집 화면과 양식 안내문의 언어는 별도로 선택합니다. 영어, 일본어, 중국어(간체·번체), 한국어, 스페인어, 프랑스어, 독일어, 브라질 포르투갈어의 9개 언어를 지원합니다. 언어를 바꿔도 사용자가 작성한 질문이나 기존 템플릿 문구가 자동으로 번역되지 않습니다.

## 화면 미리보기(영어 스크린샷)

![데스크톱 양식 편집기](docs/images/editor-en.png)

| 모바일 미리보기 | 설치 ZIP 다운로드 | 초기 설정 |
| --- | --- | --- |
| ![모바일 미리보기](docs/images/mobile-en.png) | ![ZIP 내보내기](docs/images/export-en.png) | ![서버 초기 설정 화면](docs/images/setup-en.png) |

[편집기 사용 설명서](https://takumi-dev.github.io/portable-form-builder/site/guide/ko.html) · [제작부터 설치까지 단계별 안내](https://takumi-dev.github.io/portable-form-builder/site/install/ko.html) · [보안 및 개인정보](https://takumi-dev.github.io/portable-form-builder/site/security/ko.html) · [메일 설정 및 스팸 방지 가이드](https://takumi-dev.github.io/portable-form-builder/site/builder/mail-guide.html?ui=ko)

## 기존 홈페이지에 입력 항목만 표시하기

내보내기에서 기존 페이지에 삽입을 열고 **입력 항목만 (외곽 테두리 없음)**을 선택하면 양식 자체의 제목, 표지, 배경, 테두리와 그림자가 숨겨집니다. 사이트의 배경을 유지하며 사용할 수 있는 너비와 기본 글꼴을 따릅니다. 질문 이름, 입력 항목, 제출 버튼, 유효성 검사 및 확인 화면은 그대로 유지되고 입력 항목과 버튼의 색은 양식 설정을 따릅니다.

제목, 표지, 테두리까지 표시하려면 전체 양식 디자인 유지를 선택하세요. 독립형 양식 페이지는 변경되지 않습니다.

[실제 예시에서 두 표시 방식 사용하기](https://takumi-dev.github.io/portable-form-builder/site/embed-demo.html?lang=ko)

| 입력 항목만 (테두리 없음) | 전체 양식 디자인 |
| --- | --- |
| ![입력 항목만 (테두리 없음)](docs/images/embedded-fields-en.png) | ![전체 양식 디자인](docs/images/embedded-design-en.png) |

## 템플릿

편집 가능한 기본 템플릿 84개 중 80개는 사진을 포함합니다. 업종, 용도, 양식 언어로 검색하고 미리 본 후 디자인만 적용하거나 양식 전체를 바꿀 수 있습니다. 템플릿은 원래 언어로 제공되지만 필요한 문구를 직접 수정할 수 있습니다.

**[인터랙티브 템플릿 갤러리](https://takumi-dev.github.io/portable-form-builder/collection.html?ui=ko)** · [사진 및 템플릿 편집 안내](https://takumi-dev.github.io/portable-form-builder/site/templates/ko.html)

![템플릿 탐색기](docs/images/templates-en.png)

| 기업 문의 | 콘퍼런스 등록 |
| --- | --- |
| ![기업 문의 양식 템플릿](docs/images/template-1-en.png) | ![콘퍼런스 참가 등록 양식 템플릿](docs/images/template-2-en.png) |

## 홈페이지에 공개하는 방법

1. 온라인 편집기에서 템플릿을 고르고 질문, 색상, 배치를 수정한 후 스마트폰 화면을 확인합니다. 미리보기는 실제 응답을 전송하지 않습니다.
2. 편집할 파일을 따로 저장하고 **내보내기**에서 웹 호스팅용 ZIP을 다운로드합니다. 표시되는 초기 설정 키는 안전하게 보관하세요.
3. 컴퓨터에서 ZIP의 압축을 풀고 호스팅 서버에 새 폴더(예: `contact`)를 만들어 압축 해제된 파일 전체를 업로드하세요. 기존 계약이나 계정을 재사용할 수 있습니다. 원래 ZIP, 설정 키, 편집 파일과 비밀번호는 컴퓨터에 보관하고 웹 서버에 올리지 마세요.
4. 브라우저에서 `setup.php`를 열고 키를 입력한 후 응답 저장 위치를 선택하세요. 필요한 경우 알림 메일을 설정하고 Turnstile로 원치 않는 제출을 줄일 수 있습니다.
5. 가상의 응답을 제출하여 실제 동작을 확인하고 문제가 없다면 현재 양식의 URL을 안내합니다.

[스크린샷이 포함된 설치 안내](https://takumi-dev.github.io/portable-form-builder/site/install/ko.html)에서 호스팅, 메일, 스팸 대책 및 Turnstile 설정을 단계별로 확인하세요.

실제 응답을 접수하기 전에는 HTTPS, 웹에서 직접 열 수 없는 데이터 저장 위치, 원치 않는 제출 방지 및 메일 수신을 직접 확인하세요. [보안 안내](https://takumi-dev.github.io/portable-form-builder/site/security/ko.html).

## 동작 확인 환경

개발 과정에서 다음 환경을 확인했습니다.

- **화면 크기와 브라우저:** Mac의 Chrome, Firefox, Safari에서 데스크톱과 스마트폰 화면 너비를 확인했습니다. 자동화 테스트에는 Chromium, Firefox, WebKit도 사용했습니다.
- **웹 호스팅:** HTTPS 공유 호스팅에 설치했으며 PHP 8.2–8.5, Apache, nginx/PHP-FPM 환경에서도 테스트했습니다.
- **응답 저장:** CSV 파일, SQLite, MySQL 및 MariaDB 데이터베이스를 확인했습니다.
- **기존 홈페이지 삽입:** 일반 HTML, WordPress, Bootstrap, Tailwind를 사용한 페이지에서 확인했습니다.
- **소스 코드 빌드(개발자용):** Node.js 22.23.4와 26.15.1에서 빌드 및 자동화 테스트를 통과했으며 GitHub Actions에서는 24 버전도 확인했습니다. 자세한 내용은 [개발자 안내](docs/LOCAL.ko.md)를 참고하세요.

실제 응답을 접수하기 전에 자신의 홈페이지에 양식을 설치하고 제출과 메일 수신을 확인하세요.

문제가 있다면 브라우저, PHP 버전, 재현 절차를 [Issue](https://github.com/takumi-dev/portable-form-builder/issues)에 알려주세요. 실제 응답이나 인증 정보를 첨부하지 마세요. 보안 취약점은 [보안 안내](https://takumi-dev.github.io/portable-form-builder/site/security/ko.html)에 따라 비공개로 신고해 주세요.

## 개발자용

<details>
<summary>로컬 실행, 기존 웹사이트 삽입, API 및 기술 자료</summary>

### 소스 코드로 빌드하기 (개발자용)

소스 코드를 수정해 편집기를 직접 빌드하려면 다음 단계를 진행합니다. 완성된 다운로드 버전에는 필요하지 않습니다.

1. [GitHub 저장소](https://github.com/takumi-dev/portable-form-builder)의 Code → Download ZIP을 선택하여 소스 코드의 압축을 풀거나 `git clone https://github.com/takumi-dev/portable-form-builder.git`를 실행합니다.
2. [Node.js 공식 사이트](https://nodejs.org/)에서 LTS(장기 지원) 버전을 설치합니다. npm은 일반적으로 함께 설치됩니다.
3. 터미널(Windows에서는 PowerShell 등)을 열고 설치되었는지 확인합니다.

   ```sh
   node -v
   npm -v
   ```

4. 터미널에서 `package.json` 파일이 있는 프로젝트 폴더로 이동하고 다음 명령어를 순서대로 실행합니다.

   ```sh
   npm ci
   npm run build
   ```

5. 빌드가 끝나면 생성된 `dist/index.html`을 브라우저로 열거나 `dist/`를 HTTPS로 호스팅합니다. [로컬 개발 환경 및 Docker](docs/LOCAL.ko.md)를 참고하세요.

HTML/CSS/JavaScript의 내보내기에는 선택 사항인 PHP 백엔드가 들어갑니다. 자신의 서버에서 CSV, SQLite, MySQL 저장 및 메일 알림이 가능하며 자체 HTTPS 엔드포인트를 사용하는 정적 모드도 제공합니다.

압축 해제한 양식을 기존 사이트와 같은 오리진의 HTTPS 경로(예: `contact/`)에 업로드합니다. 다른 양식 내부가 아닌 HTML body에 다음 코드를 추가하세요.

```html
<script src="./contact/form.js" data-mode="fields"></script>
```

기존 사이트 CSS와 격리하려면 `data-mode="shadow"` 또는 iframe을 사용하고, 스타일 상속이나 PHP include 방식도 선택할 수 있습니다. 정적 API 모드는 multipart/form-data를 전송합니다. 검증, 악용 방지, 요청 제한, 데이터 저장 및 알림은 수신 엔드포인트에서 담당해야 합니다. API 키를 URL, 편집기 또는 프로젝트 JSON에 넣지 마세요.

[런타임 및 데이터 규약](docs/CONTRACT.ko.md) · [버전 1 JSON 스키마](src/schema.json) · [템플릿 작성 규칙 (개발자용)](docs/TEMPLATE-AGENT.ko.md) · [변경 기록](CHANGELOG.ko.md)

</details>

프로젝트의 자체 코드는 MIT 라이선스를 따릅니다. 타사 구성 요소는 각자의 라이선스를 유지합니다. 재배포할 때 관련 라이선스와 저작권 고지 사항을 보존하세요. [MIT](LICENSE) · [타사 라이선스](docs/THIRD-PARTY.ko.md) · [PHPMailer(LGPL-2.1)](vendor/mail/LICENSE).

npm 프로젝트에서는 `npm install portable-form-builder`를 실행하고 브라우저에서 `node_modules/portable-form-builder/dist/index.html`을 열면 됩니다. 빌드가 필요 없으며 JavaScript import API가 아닌 빌드된 브라우저 파일을 제공합니다.
