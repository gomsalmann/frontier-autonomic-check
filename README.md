# frontier-autonomic-check

프론티어신경과의원의 **자율신경 4축 자가테스트** 공개 웹앱입니다.

- 라이브: https://gomsalmann.github.io/frontier-autonomic-check/
- 성격: 유튜브·인스타그램 등에서 공유하는 **공개용 자가 점검 페이지**
- 사전문진(`frontier-intake`)과 완전히 분리된 정적 사이트입니다. 이름·전화번호 등 개인정보를 받지 않고, 서버나 DB로 아무것도 보내지 않습니다. 답변은 브라우저 메모리 안에서만 계산되고 새로고침하면 사라집니다.

## 구성

| 문항 | 내용 |
|---|---|
| 1~12 | 자율신경 4축(지휘부·중계소·현장팀·토양) 각 3문항, 최근 2주 기준 0~3점 |
| 13~16 | 신경과 진료가 먼저 필요한 신호(Red Flag) 4문항, 예/아니오 |

- 축 점수: 축마다 0~9점. 0~2 양호 / 3~5 주의 / 6~9 집중 리셋 필요
- Red Flag가 하나라도 '예'이면 결과 최상단에 진료 안내 카드와 예약 버튼을 먼저 보여 줍니다.
- 결과 화면: 4축 레이더 차트 + 축별 막대 + 가장 부담이 큰 축 설명 + 병원 연결 CTA

## 파일

```
index.html                 화면 뼈대 (시작 / 문항 / 결과)
assets/styles.css          디자인 (딥네이비 #1B194F + 보라, 모바일 390px 우선)
assets/app.js              문항·채점·차트·화면 전환 (외부 라이브러리 없음)
assets/frontier-logo-navy.svg   로고
assets/favicon.svg         파비콘
assets/pretendard-subset.woff2  Pretendard 서브셋 (약 110KB)
```

## 수정 방법

1. `index.html`의 시작 화면 문구나 `assets/app.js`의 `QUESTIONS`·`AXES`를 고칩니다.
2. 문구를 바꿔 새 글자가 생기면 폰트 서브셋을 다시 만들어야 합니다(없는 글자는 시스템 폰트로 대체됩니다).
   `python3 -m fontTools.subset <PretendardVariable.woff2> --text-file=<사용 글자 모음> --flavor=woff2 --output-file=assets/pretendard-subset.woff2`
3. `main` 브랜치에 push하면 GitHub Pages가 1분 안에 자동 반영합니다.

## 배포

GitHub Pages (branch `main`, root). `.nojekyll` 포함.
