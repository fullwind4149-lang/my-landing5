# 전통과 AI를 연결하는 강사 추경여

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)

한국 전통문화와 최신 AI 기술의 조화로운 만남을 소개하는 강사 프로필 웹사이트입니다.

## 📋 프로젝트 개요

이 웹사이트는 한복을 입은 전문 강사 추경여의 프로필, 강의 레퍼런스, 수강생 리뷰, 그리고 강의 문의 기능을 제공하는 원페이지 웹사이트입니다. 전통과 현대, 문화와 기술의 경계를 넘나드는 독특한 강사 브랜드를 시각적으로 표현했습니다.

## ✨ 주요 기능

### 현재 구현된 기능

#### 1. 🎨 메인 배너 (Hero Section)
- **Spline 3D 인터랙티브 배경**: 제공된 Spline 임베드 코드를 활용한 역동적인 3D 배경
- **그라데이션 오버레이**: 가독성을 높이는 우아한 오버레이
- **CTA 버튼**: 강의 문의하기, 강사 소개 보기
- **스크롤 인디케이터**: 부드러운 스크롤 유도

#### 2. 👩‍🏫 강사 소개 (About Section)
- **프로필 이미지**: 제공된 한복 프로필 사진 통합
- **강사 경력 및 전문성**: 상세한 강사 소개
- **전문 분야 카드**: 전통문화 교육, AI 기술 활용, 창의적 융합
- **뱃지 시스템**: 핵심 키워드 표시

#### 3. 📚 레퍼런스 (References Section)
- **동적 로딩**: RESTful API를 통한 레퍼런스 데이터 로딩
- **카테고리 필터**: 전체, 강의, 프로젝트, 컨설팅, 워크샵
- **주요 레퍼런스 배지**: 중요 프로젝트 강조
- **이미지 갤러리**: Unsplash 이미지와 함께 시각적 표현
- **호버 애니메이션**: 카드 상호작용

#### 4. ⭐ 수강생 리뷰 (Reviews Section)
- **동적 리뷰 로딩**: 데이터베이스에서 리뷰 불러오기
- **별점 시스템**: 5점 만점 평가
- **리뷰 작성 기능**: 모달 폼을 통한 새 리뷰 등록
- **실시간 업데이트**: 리뷰 작성 후 즉시 반영
- **아바타 생성**: 이름 첫 글자로 자동 생성

#### 5. 📧 강의 문의 (Contact Section)
- **문의 양식**: 이름, 이메일, 연락처, 제목, 내용
- **데이터베이스 저장**: 문의 내용 자동 저장
- **상태 관리**: pending, processing, completed
- **토스트 알림**: 전송 성공/실패 피드백
- **강의 정보**: 강의 분야, 대상, 진행 방식 안내

#### 6. 🎯 내비게이션 및 UX
- **고정 네비게이션**: 스크롤 시 투명도 변경
- **모바일 반응형**: 햄버거 메뉴
- **부드러운 스크롤**: 섹션 이동 애니메이션
- **스크롤 애니메이션**: Intersection Observer 활용

### 데이터 구조

#### Inquiries (문의) 테이블
```
- id: 고유 식별자
- name: 문의자 이름
- email: 문의자 이메일
- phone: 연락처
- subject: 문의 제목
- message: 문의 내용
- status: 문의 상태 (pending/processing/completed)
- inquiry_date: 문의 일시
```

#### Reviews (리뷰) 테이블
```
- id: 고유 식별자
- reviewer_name: 리뷰 작성자 이름
- course_name: 강의명
- rating: 평점 (1-5)
- review_text: 리뷰 내용
- review_date: 리뷰 작성일
- is_visible: 공개 여부
```

#### References (레퍼런스) 테이블
```
- id: 고유 식별자
- title: 레퍼런스 제목
- category: 카테고리 (강의/프로젝트/컨설팅/워크샵/기타)
- client: 클라이언트/기관명
- description: 상세 설명
- date: 진행 날짜
- image_url: 이미지 URL
- is_featured: 주요 레퍼런스 여부
```

## 🚀 기능별 URI 및 엔드포인트

### 웹페이지 섹션
- `/` (index.html) - 메인 페이지
  - `#home` - 메인 배너
  - `#about` - 강사 소개
  - `#references` - 레퍼런스
  - `#reviews` - 수강생 리뷰
  - `#contact` - 강의 문의

### RESTful API 엔드포인트
- `GET tables/references?limit=100&sort=-created_at` - 레퍼런스 목록 조회
- `GET tables/reviews?limit=100&sort=-created_at` - 리뷰 목록 조회
- `POST tables/inquiries` - 새 문의 등록
- `POST tables/reviews` - 새 리뷰 등록

## 🎨 디자인 컨셉

### 색상 팔레트
- **Primary**: #3b82f6 (Blue) - 현대성과 신뢰
- **Secondary**: #8b5cf6 (Purple) - 창의성과 혁신
- **Accent**: #f59e0b (Amber) - 전통의 따뜻함
- **Success**: #10b981 (Green)
- **Dark**: #1f2937 (Gray)

### 타이포그래피
- **Serif Font**: Noto Serif KR - 전통적 우아함
- **Sans Font**: Noto Sans KR - 현대적 가독성

### 디자인 특징
- **전통과 현대의 조화**: 한복 이미지와 3D 애니메이션의 조합
- **그라데이션 활용**: 부드러운 색상 전환
- **카드 기반 레이아웃**: 모던한 정보 구조
- **마이크로 인터랙션**: 호버, 클릭 시 애니메이션
- **반응형 디자인**: 모바일부터 데스크톱까지 최적화

## 🛠 기술 스택

### Frontend
- **HTML5**: 시맨틱 마크업
- **CSS3**: Custom CSS + Tailwind CSS (CDN)
- **JavaScript (ES6+)**: Vanilla JS
- **Font Awesome**: 아이콘
- **Google Fonts**: Noto Serif KR, Noto Sans KR

### Backend & Data
- **RESTful Table API**: 데이터 CRUD 작업
- **JSON**: 데이터 교환 형식

### 3rd Party
- **Spline**: 3D 인터랙티브 배경
- **Unsplash**: 레퍼런스 이미지

## 📂 프로젝트 구조

```
.
├── index.html              # 메인 HTML 파일
├── data-manager.html       # 데이터베이스 관리 페이지
├── css/
│   └── style.css          # 커스텀 스타일시트
├── js/
│   └── main.js            # JavaScript 로직
├── data/                  # 데이터 백업 파일
│   ├── inquiries.json     # 문의 데이터 스키마 및 백업
│   ├── reviews.json       # 리뷰 데이터 스키마 및 백업
│   └── references.json    # 레퍼런스 데이터 스키마 및 백업
└── README.md              # 프로젝트 문서
```

## 💾 데이터베이스 관리

### 데이터 관리 페이지 접속
웹사이트의 데이터를 확인하고 관리하려면:
```
https://your-domain.com/data-manager.html
```

### 주요 기능
1. **실시간 데이터 조회**: 각 테이블의 최신 데이터를 실시간으로 확인
2. **데이터 내보내기**: JSON 형식으로 데이터 백업
3. **탭 기반 인터페이스**: 문의, 리뷰, 레퍼런스를 쉽게 전환
4. **시각적 표시**: 상태, 평점, 날짜 등을 직관적으로 표시

### 데이터 백업 파일
`data/` 폴더에 각 테이블의 스키마와 샘플 데이터가 JSON 형식으로 저장되어 있습니다:

#### inquiries.json
```json
{
  "tableName": "inquiries",
  "description": "강의 문의 데이터",
  "fields": [...],
  "data": []
}
```

#### reviews.json
```json
{
  "tableName": "reviews",
  "description": "수강생 리뷰 데이터",
  "fields": [...],
  "data": [샘플 리뷰 3개]
}
```

#### references.json
```json
{
  "tableName": "references",
  "description": "레퍼런스 데이터",
  "fields": [...],
  "data": [샘플 레퍼런스 4개]
}
```

### RESTful API 사용법
데이터는 RESTful API를 통해 관리됩니다:

### 1. 웹사이트 접속
브라우저에서 index.html을 열거나 배포된 URL로 접속합니다.

### 2. 네비게이션
상단 메뉴를 클릭하여 원하는 섹션으로 이동합니다.

### 3. 레퍼런스 필터링
레퍼런스 섹션에서 카테고리 버튼을 클릭하여 원하는 유형의 프로젝트만 볼 수 있습니다.

### 4. 리뷰 작성
"리뷰 작성하기" 버튼을 클릭하여 강의 후기를 남길 수 있습니다.
- 이름 입력
- 강의명 입력
- 별점 선택 (1-5점)
- 리뷰 내용 작성

### 5. 강의 문의
문의 섹션에서 강의 관련 문의를 보낼 수 있습니다.
- 필수 정보: 이름, 이메일, 제목, 내용
- 선택 정보: 연락처

## 🔧 개발자 가이드

### 레퍼런스 추가
```javascript
// RESTful API로 새 레퍼런스 추가
fetch('tables/references', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
        title: '레퍼런스 제목',
        category: '강의',
        client: '클라이언트명',
        description: '상세 설명',
        date: '2024-01-01T00:00:00Z',
        image_url: 'https://example.com/image.jpg',
        is_featured: false
    })
});
```

### 리뷰 관리
```javascript
// 특정 리뷰 비공개 처리
fetch('tables/reviews/{review_id}', {
    method: 'PATCH',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
        is_visible: false
    })
});
```

### 문의 상태 업데이트
```javascript
// 문의 상태를 '처리 중'으로 변경
fetch('tables/inquiries/{inquiry_id}', {
    method: 'PATCH',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
        status: 'processing'
    })
});
```

## 📱 반응형 브레이크포인트

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎭 애니메이션 효과

- **Fade In Up**: 섹션 스크롤 시 등장
- **Hover Effects**: 카드 호버 시 확대 및 그림자
- **Modal Slide**: 모달 창 부드러운 등장
- **Toast Notification**: 알림 슬라이드 인
- **Star Rating**: 별점 호버 애니메이션

## 🚧 향후 개발 계획

### Phase 2 (미구현 기능)
1. **관리자 대시보드**
   - 문의 관리 페이지
   - 리뷰 승인/거부 시스템
   - 레퍼런스 CRUD 관리

2. **고급 기능**
   - 검색 기능 (레퍼런스, 리뷰)
   - 페이지네이션
   - 이미지 업로드 기능
   - 소셜 미디어 연동
   - 다국어 지원 (한/영)

3. **SEO 최적화**
   - 메타 태그 최적화
   - Open Graph 설정
   - 사이트맵 생성

4. **성능 개선**
   - 이미지 lazy loading
   - CSS/JS 최소화
   - 캐싱 전략

5. **추가 섹션**
   - 블로그/뉴스
   - 강의 일정 캘린더
   - FAQ 섹션
   - 포트폴리오 갤러리

## 💡 추천 개발 순서

1. **관리자 페이지 구축**: 콘텐츠 관리를 위한 별도 페이지 생성
2. **이미지 업로드**: 레퍼런스 이미지 직접 업로드 기능
3. **검색 및 필터**: 고급 검색 및 정렬 기능
4. **강의 일정**: 예정된 강의 일정 표시
5. **블로그 통합**: 강의 노하우 및 인사이트 공유

## 📞 문의 및 지원

웹사이트의 "강의 문의" 섹션을 통해 연락 주시거나, 개발 관련 문의는 프로젝트 관리자에게 문의해주세요.

## 📄 라이선스

© 2024 추경여. All rights reserved.

---

**Made with ❤️ by connecting tradition and technology**