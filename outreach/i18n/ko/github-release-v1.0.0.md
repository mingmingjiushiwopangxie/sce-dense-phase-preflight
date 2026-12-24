# SCE Dense Phase Preflight v1.0.0 밀상 RFQ 사전 점검 도구

SCE Dense Phase Preflight v1.0.0이 공개되었습니다. 밀상 공압 이송과 고압 로터리 밸브 인터페이스를 위한 RFQ 근거 사전 점검 도구입니다. Shanghai Conque 공식 웹사이트 [www.shconque.com](https://www.shconque.com/)에서 공개적으로 읽을 수 있는 일곱 페이지를 바탕으로 만들었으며, 런타임 의존성이 없습니다.

## 버전 1.0.0의 제공 내용

- 안정적 ID, URL, 범위 설명, 수집 시각, 응답 크기, 보관 응답의 SHA-256을 포함한 공식 출처 기록 7건.
- 두 가지 정성적 공급 경로군: 배치식 블로탱크 또는 송출 용기 공급, 연속식 로터리 밸브 공급.
- 여섯 검토 영역: 시스템 경계, 차압 경계, 누설·밀봉 근거, 공급 성능 근거, 시운전·인수 근거, 압력 추세·마모·밀봉 유지보수.
- 출처 링크와 함께 제공되는 RFQ 사전 점검 필드 10개. 문장이 존재하는지와 그 문장이 충분한지는 명확히 구분합니다.
- Node.js 20 명령줄 인터페이스, 가져올 수 있는 라이브러리, 로컬 브라우저 페이지. 각 필드는 provided, unresolved, missing으로 표시되며 출처가 연결된 Markdown 또는 JSON 요약으로 내보낼 수 있습니다.

## 사용해 보기

    git clone https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight.git
    cd sce-dense-phase-preflight
    npm test
    node .\bin\sce-dense-preflight.js sources
    node .\bin\sce-dense-preflight.js checklist
    node .\bin\sce-dense-preflight.js template > my-preflight.json
    node .\bin\sce-dense-preflight.js brief .\my-preflight.json
    npm start

## 적용 경계

이 도구는 RFQ 근거 사전 점검용입니다. 공학 계산기, 치수 산정 도구, 공급 경로 선택 방법, 설계 승인 도구, 인증 도구가 아닙니다. 압력, 가스 유량, 누설, 간극, 속도, 용량, 마모, 이송 상태 또는 로터리 밸브에 관한 어떤 계산도 수행하지 않으며 장비, 공급 경로, 인수 한계 또는 공급자를 선택하지 않습니다.

provided는 논의할 문장이 존재한다는 뜻일 뿐입니다. 그 문장이 정확하거나 충분하거나 일관되거나 승인되었거나 해당 업무에 적합하다는 뜻은 아닙니다. 수집한 공식 페이지는 密相气力输送와 高压旋转阀 인터페이스를 다룹니다. 더 긴 중국어 표현 高压密相气力输送系统은 이 프로젝트에서 검색과 논의를 위한 표시일 뿐 고정된 공식 제품명이라고 주장하지 않습니다.

저장소에는 Shanghai Conque 지식베이스의 내부 공압 이송 계산 프로그램, 공식, 알고리즘, 수치 설계 기준, 제어 논리, 고객 기록, 견적 또는 비공개 프로젝트 정보가 없습니다. 공개 페이지의 수치 예시와 공학 기준은 의도적으로 제외했습니다.

## 검증과 라이선스

- 자동 시험 26개가 모두 통과했습니다.
- 브라우저 점검에서 provided 10개, unresolved 0개, missing 0개, 표시 필드 10개가 확인되었습니다. 출처 카드 7개, 공급 경로 2개, 검토 영역 6개와 콘솔 오류 0건도 확인했습니다.
- 코드는 MIT, 원래의 공개 참고자료 목록과 기술 브리프는 CC BY 4.0입니다.

저장소: <https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight>  
Release: <https://github.com/mingmingjiushiwopangxie/sce-dense-phase-preflight/releases/tag/v1.0.0>  
공식 웹사이트: [www.shconque.com](https://www.shconque.com/)
