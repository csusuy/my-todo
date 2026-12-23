
# 💜 MY TODO

**나만의 할 일을 쉽고 편리하게 관리하는 Todo 서비스**

MY TODO는 React와 Supabase를 활용하여 제작한 할 일 관리 웹 애플리케이션입니다.

사용자는 할 일을 등록하고, 목록을 확인하고, 상세 내용을 수정하거나 삭제할 수 있습니다. 또한 완료 여부를 변경하고 데이터베이스에 저장된 내용을 관리할 수 있습니다.

## 🌐 배포 주소

- 서비스: https://my-todo-five-iota.vercel.app/
- GitHub: https://github.com/csusuy/my-todo

## ✨ 주요 기능

- **할 일 등록 (Create)**: 제목과 내용을 입력하여 새로운 할 일 등록
- **할 일 목록 조회 (Read)**: 등록된 할 일 목록 확인
- **할 일 상세 조회**: 개별 할 일의 상세 정보 확인
- **할 일 수정 (Update)**: 기존 할 일의 제목과 내용 수정
- **할 일 삭제 (Delete)**: 불필요한 할 일 삭제
- **완료 상태 변경**: 할 일의 완료 및 미완료 상태 변경
- **데이터 영구 저장**: Supabase 데이터베이스 연동
- **페이지 이동**: React Router를 이용한 페이지 이동
- **상태별 화면 처리**: Loading, Error, Empty 상태 표시

## 🛠 기술 스택

| 구분 | 기술 |
|---|---|
| Frontend | React 19 |
| Language | JavaScript (JSX) |
| Build Tool | Vite |
| Routing | React Router DOM 7 |
| State Management | useState, Context API |
| Custom Hook | useTodos |
| Backend / Database | Supabase |
| Package Manager | npm |
| Deployment | Vercel |
| Version Control | Git, GitHub |

## 📁 프로젝트 구조

```text
react-mission/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── EmptyState.jsx
│   │   ├── ErrorState.jsx
│   │   ├── Header.jsx
│   │   ├── Input.jsx
│   │   ├── Loading.jsx
│   │   ├── TodoCard.jsx
│   │   └── TodoForm.jsx
│   ├── hooks/
│   │   ├── TodoContext.jsx
│   │   └── useTodos.js
│   ├── lib/
│   │   ├── supabase.js
│   │   └── testSupabase.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── NotFound.jsx
│   │   ├── TodoDetail.jsx
│   │   ├── TodoEdit.jsx
│   │   ├── TodoListPage.jsx
│   │   └── TodoNew.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── package.json
└── README.md
```

## 🗄 Supabase 연동

Supabase를 데이터베이스로 사용하여 할 일 데이터를 관리합니다.

구현한 데이터 처리 기능:

- 전체 할 일 목록 조회
- 새로운 할 일 등록
- 기존 할 일 수정
- 할 일 삭제
- 완료 상태 업데이트

데이터베이스에 저장된 데이터를 조회하므로 브라우저를 새로고침해도 데이터가 유지됩니다.

## 🚀 프로젝트 실행 방법

### 1. 저장소 복제

```bash
git clone https://github.com/csusuy/my-todo.git
```

### 2. 프로젝트 폴더 이동

```bash
cd my-todo
```

### 3. 패키지 설치

```bash
npm install
```

### 4. 환경변수 설정

프로젝트 최상위 폴더에 `.env` 파일을 생성합니다.

```env
VITE_SUPABASE_URL=Supabase_Project_URL
VITE_SUPABASE_ANON_KEY=Supabase_Public_Key
```

실제 Supabase 프로젝트의 URL과 공개용 키를 입력해야 합니다.

`.env` 파일은 GitHub에 업로드하지 않습니다.

### 5. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 다음 주소로 접속합니다.

http://localhost:5173/

## 📦 빌드 및 코드 검사

```bash
npm run build
```

```bash
npm run lint
```

## 🎨 디자인

MY TODO는 Purple 컬러를 중심으로 구성한 Dashboard 스타일의 UI를 적용했습니다.

사용자가 할 일을 직관적으로 확인하고 관리할 수 있도록 화면을 구성했습니다.

## 📌 프로젝트 목표

React의 기본 개념과 데이터 관리 방법을 학습하고, 실제 데이터베이스와 연동되는 CRUD 서비스를 구현하는 것을 목표로 제작했습니다.

컴포넌트 재사용, Context API, 커스텀 훅, 비동기 데이터 처리 및 배포 과정을 경험했습니다.

---

**MY TODO | React & Supabase Project** 💜
