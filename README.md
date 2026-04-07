# Jaemin Son GitHub Pages 사이트

이 폴더는 GitHub Pages에 바로 올릴 수 있는 정적 사이트입니다.

## 포함 파일

- `index.html` : 메인 홈페이지
- `coursework.html` : 상세 coursework 페이지
- `content.js` : 메인 사이트 내용 수정 파일
- `coursework-data.js` : coursework 데이터
- `styles.css` : 공통 스타일
- `main.js` : 메인 페이지 동작 스크립트
- `coursework.js` : coursework 페이지 동작 스크립트
- `assets/jaemin-son-cv.pdf` : CV PDF
- `assets/jaemin-son-coursework.pdf` : coursework PDF
- `assets/jaemin-son-coursework.csv` : coursework CSV
- `.nojekyll` : GitHub Pages에서 정적 파일 그대로 배포하기 위한 설정

## 가장 쉬운 배포 방법 (브라우저만 사용)

### 1) 리포지토리 만들기

GitHub에서 새 리포지토리를 만듭니다.

권장 이름:

- `사용자이름.github.io`

예시:

- GitHub 아이디가 `JMmon6365`이면 리포지토리 이름은 `JMmon6365.github.io`

이렇게 하면 주소가 아래처럼 됩니다.

- `https://JMmon6365.github.io`

### 2) 이 ZIP 파일 압축 해제

압축을 풀면 아래 파일들이 보입니다.

- `index.html`
- `coursework.html`
- `content.js`
- `main.js`
- `styles.css`
- `assets/`
- `.nojekyll`

### 3) GitHub에 업로드

리포지토리 첫 화면에서:

- `Add file` → `Upload files`
- 압축 푼 파일과 폴더를 **전부** 드래그해서 업로드
- 아래 Commit 메시지 입력
  - 예: `Initial personal website`
- `Commit changes`

중요:

- 파일을 폴더째 한 번 더 감싸서 올리면 안 됩니다.
- 즉, `index.html`이 리포지토리 최상단(root)에 있어야 합니다.

정상 구조 예시:

```text
index.html
coursework.html
content.js
main.js
styles.css
.nojekyll
assets/
```

잘못된 구조 예시:

```text
githubio-cv-site/index.html
```

## 4) GitHub Pages 켜기

리포지토리에서:

- `Settings`
- 왼쪽 메뉴 `Pages`
- `Build and deployment`
- `Source`를 `Deploy from a branch`로 선택
- `Branch`를 `main`으로 선택
- 폴더는 `/(root)` 선택
- `Save`

잠시 기다리면 사이트가 배포됩니다.

## 5) 배포 주소 확인

몇 분 뒤 아래 주소로 접속합니다.

- `https://사용자이름.github.io`

만약 일반 리포지토리 이름으로 만들었다면 주소는 아래 형태입니다.

- `https://사용자이름.github.io/리포지토리이름`

이 사이트는 상대경로를 사용하므로 두 방식 모두 동작합니다.

---

## Git을 사용할 때

```bash
git init
git branch -M main
git remote add origin https://github.com/사용자이름/사용자이름.github.io.git
git add .
git commit -m "Initial personal website"
git push -u origin main
```

그 다음 GitHub에서 `Settings -> Pages`로 가서 `main` / `/(root)`를 선택하면 됩니다.

## 내용 수정 방법

### 프로필, 논문, 수상, 소개 문구 수정

- `content.js`만 수정하면 됩니다.

수정할 항목 예시:

- `profile` : 이름, 이메일, 링크, 소개
- `about` : 소개 문단
- `experience` : TA, RA, 발표 경력
- `projects` : 연구 주제
- `publications` : 논문/working paper
- `education` : 학력
- `awards` : 장학/수상
- `skills` : 스킬 및 연구 관심

### coursework 표 수정

- `coursework-data.js`를 수정하거나
- `assets/jaemin-son-coursework.csv`를 새 파일로 바꾼 뒤 `coursework-data.js`를 다시 생성하면 됩니다.

간단히 내용만 바꾸려면 `coursework-data.js`를 직접 수정하는 쪽이 더 쉽습니다.

## PDF 교체 방법

CV를 새로 바꾸고 싶으면:

- `assets/jaemin-son-cv.pdf`를 새 PDF로 덮어쓰기

coursework PDF를 바꾸고 싶으면:

- `assets/jaemin-son-coursework.pdf`를 새 PDF로 덮어쓰기

파일명을 유지하면 링크를 다시 수정할 필요가 없습니다.

## 커스텀 도메인 연결 (선택)

예를 들어 `jaeminson.com` 같은 도메인을 쓰고 싶으면:

1. GitHub `Settings -> Pages`의 `Custom domain`에 도메인 입력
2. 도메인 업체 DNS에서 GitHub Pages용 레코드 설정
3. 인증서가 발급되면 HTTPS 사용

## 추천 운영 방식

사이트 운영은 아래 순서가 가장 편합니다.

1. GitHub에 먼저 업로드
2. 주소 확인
3. `content.js` 문구 다듬기
4. CV PDF 최신본으로 교체
5. 필요하면 커스텀 도메인 연결

## 다음에 바로 수정하면 좋은 부분

- 메인 소개 문구를 더 본인 말투에 맞게 다듬기
- working paper 링크 추가
- Google Scholar 링크 추가
- 논문별 abstract/summary 페이지 확장
- 사진을 넣고 싶으면 `profile.avatar`에 이미지 경로 추가
