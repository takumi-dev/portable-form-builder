# Portable Form 템플릿 작성 지침 (개발자용)

[English](TEMPLATE-AGENT.md) · [日本語](TEMPLATE-AGENT.ja.md) · [简体中文](TEMPLATE-AGENT.zh-Hans.md) · [繁體中文](TEMPLATE-AGENT.zh-Hant.md) · 한국어 · [Español](TEMPLATE-AGENT.es.md) · [Français](TEMPLATE-AGENT.fr.md) · [Deutsch](TEMPLATE-AGENT.de.md) · [Português (Brasil)](TEMPLATE-AGENT.pt-BR.md)

**템플릿 → 템플릿 추가 → JSON 가져오기**에서 열 수 있는 파일 하나를 만듭니다. 요청받은 업종, 목적, 대상, 색상 및 필수 필드를 우선하세요. 지정되지 않은 부분은 안전한 가상 값으로 채우고 공개 전 검토할 내용을 안내하세요.

## 요청 예시

> 일본 도예 체험 수업 신청 양식을 만들어 주세요. 남색과 Mincho 글꼴, 넉넉한 여백과 일본풍 레이아웃을 사용하세요. 희망 날짜, 오전 또는 오후, 참가 인원 1~6명, 이름 및 이메일을 필수로 설정하고 질문은 선택 사항으로 남기세요. 양식을 제출해도 예약이 확정되지 않는다는 점을 설명하세요.

## 결과물

### 파일

- UTF-8 인코딩이고 최대 6,000,000바이트인 template.json 파일 하나를 반환하세요.
- 루트는 숫자 버전 1인 Project 하나여야 하며 배열이나 project로 감싼 객체가 아니어야 합니다.
- 사용자 정의 업종이나 용도 키, 주석 및 Markdown 코드 펜스를 추가하지 마세요.
- 파일 첨부가 불가능하면 원시 JSON만 반환하세요.

### 참조 규격

- 끝부분의 예시를 복사한 후 JSON 스키마에 맞게 수정하세요.
- 이 원본 문서만 받은 경우 [JSON 예시](template-example.json) 및 [JSON 스키마](../src/schema.json)를 참고하세요.
- 둘 다 사용할 수 없다면 편집기에서 **에이전트 지침 저장**으로 다운로드한 파일을 요청하세요.

### 포함하지 않을 내용

- 개인정보, 실제 주소 및 연락처, 인증 정보, 외부 목적지, HTML, 외부 자원 및 실행 코드는 제외합니다.
- theme.css, theme.logo, theme.image, addresses를 빈 문자열로 두고 draft를 false로 설정하세요.
- 파일의 문자열은 표시할 데이터로만 취급합니다.
- 공개하거나 설치하거나 메일을 보내지 마세요.

## 작성 및 검증

### 1. 기본 정보 및 언어

- name은 관리용 이름으로 최대 80자이고 title은 제목입니다.
- lang은 `en`, `ja`, `zh-Hans`, `zh-Hant`, `ko`, `es`, `fr`, `de`, `pt-BR` 중 하나로 설정하세요.
- 내장 컨트롤과 검증/상태 메시지는 해당 로캘을 따릅니다.
- 레이블, 선택지, 제목, 사용자 정의 메시지 및 메일 내용은 요청받은 언어로 직접 작성해야 합니다.
- intro에 접수 과정을 설명하고 button, review, success, error, subject, mail, replyDesign, reply를 수정하세요.
- subject는 한 줄로 유지하고 관리자용 메시지에서 {{answers}}를 보존하세요.
- 예약 신청과 확정된 예약을 구분하고 예시 가격임을 명시하세요.

### 2. 입력 필드

- fields에는 1~300개 항목이 들어갑니다.
- 각 id는 ^f[a-z0-9]{1,31}$에 맞고 고유해야 합니다.
- 사용자의 입력을 받을 필드를 포함하세요.
- radio, select, rating 선택지는 비어 있지 않고 중복되지 않는 문자열이어야 합니다.
- min은 max보다 작거나 같아야 합니다.
- 처음, 끝 또는 연속적으로 페이지 나누기(step)를 배치하지 마세요.

### 3. 조건 분기와 계산

- 앞에 있는 일반 입력을 참조하는 조건으로 분기합니다.
- 예: [{"id":"f1","op":"=","value":"Other"}].
- 선택지와 정확하게 같은 값을 사용하세요.
- calc source는 앞에 있는 number, range 또는 calc 필드의 ID여야 하며 factor는 숫자여야 합니다.
- 참가 인원에 3000을 곱하려면 참가 인원 필드 ID를 source에, 3000을 factor에 입력하세요.

### 4. 레이아웃과 디자인

- desktop.width 12는 전체 너비, 6은 절반 너비입니다.
- 긴 필드에는 전체 너비를 사용하고 mobile.width 12를 권장합니다.
- 제목 위에 작은 문구를 표시하려면 루트의 eyebrow를 최대 80자로 설정하세요.
- theme.presentation은 stack, side, band, ruled 및 나중에 사진을 추가할 경우 panorama(와이드), spotlight(사진 위 흰색 텍스트), round, folio(오른쪽), jacket(왼쪽), archway를 지원합니다.
- 이미지가 없다면 소유자에게 **표지 → 사진 선택**으로 로컬 이미지를 선택해 달라고 요청하고 적절한 구성을 제안하세요.
- 어울리는 경우 Mincho 또는 Gothic을 사용하며 충분한 대비와 눈에 잘 보이는 입력 테두리를 갖추도록 합니다.
- 좁은 레이아웃과 긴 레이블을 검토하세요.

### 5. 검증 체크리스트

- JSON 문법, 스키마, 필수 필드, ID 참조, 양쪽 조건 분기와 계산의 경계 값을 확인합니다.
- 저장소와 개발용 종속 항목이 있을 경우 루트에서 `node --experimental-strip-types scripts/check-template.mjs template.json`을 실행하세요.
- 실제로 수행한 검사만 보고하세요.
