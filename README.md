# 🎖️ 전장 심리 테스트

> 직업군인(장교·부사관)을 위한 심리 유형 테스트  
> 20가지 현실적인 시나리오 → 16가지 유형 분석

---

## 📁 프로젝트 구조

```
military-test/
├── server.js           # Express 서버 (Railway 진입점)
├── package.json        # 의존성 & 스크립트
├── .gitignore
├── README.md
└── public/
    ├── index.html      # 골격 (HTML)
    ├── css/
    │   └── style.css   # 스타일
    └── js/
        ├── data.js     # 질문 & 유형 데이터
        └── app.js      # 애플리케이션 로직
```

---

## 🚀 로컬 실행

```bash
# 1. 의존성 설치
npm install

# 2. 서버 실행
npm start
# → http://localhost:3000
```

개발 모드 (코드 변경 시 자동 재시작):
```bash
npm run dev
```

---

## ☁️ GitHub → Railway 배포

### 1. GitHub에 올리기

```bash
git init
git add .
git commit -m "feat: 전장 심리 테스트 초기 배포"
git branch -M main
git remote add origin https://github.com/<유저명>/<레포명>.git
git push -u origin main
```

### 2. Railway에서 배포

1. [railway.app](https://railway.app) 접속 후 로그인
2. **New Project** → **Deploy from GitHub repo** 클릭
3. 이 레포지토리 선택
4. Railway가 `package.json`의 `start` 스크립트를 자동 감지
5. **Deploy** → 자동으로 빌드 & 배포 완료
6. **Settings → Networking → Generate Domain** 으로 공개 URL 발급

> ⚠️ Railway는 `process.env.PORT`를 자동 주입합니다.  
> `server.js`가 이미 `PORT` 환경변수를 읽도록 설정되어 있습니다.

---

## 🧬 테스트 구조

| 축 | 좌 | 우 |
|---|---|---|
| 전략 축 | S (전략형) | A (돌격형) |
| 관계 축 | T (팀플형) | I (독립형) |
| 원칙 축 | R (원칙형) | F (유연형) |
| 에너지 축 | H (열정형) | C (냉철형) |

- 총 **20문항** / 문항당 **4지선다**
- 각 선택지는 **2개 축에 동시 점수** 부여 (복합축 설계)
- 결과: 4축 조합 → **16가지 유형**
