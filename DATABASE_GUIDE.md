# 데이터베이스 사용 가이드

## 📊 데이터 구조

### 1. Inquiries (문의)
문의 데이터를 저장하는 테이블입니다.

**필드:**
- `id` (text): 고유 식별자
- `name` (text): 문의자 이름
- `email` (text): 문의자 이메일
- `phone` (text): 연락처
- `subject` (text): 문의 제목
- `message` (rich_text): 문의 내용
- `status` (text): 문의 상태 [pending, processing, completed]
- `inquiry_date` (datetime): 문의 일시

### 2. Reviews (리뷰)
수강생 리뷰를 저장하는 테이블입니다.

**필드:**
- `id` (text): 고유 식별자
- `reviewer_name` (text): 리뷰 작성자 이름
- `course_name` (text): 강의명
- `rating` (number): 평점 (1-5)
- `review_text` (rich_text): 리뷰 내용
- `review_date` (datetime): 리뷰 작성일
- `is_visible` (bool): 공개 여부

### 3. References (레퍼런스)
강의 및 프로젝트 레퍼런스를 저장하는 테이블입니다.

**필드:**
- `id` (text): 고유 식별자
- `title` (text): 레퍼런스 제목
- `category` (text): 카테고리 [강의, 프로젝트, 컨설팅, 워크샵, 기타]
- `client` (text): 클라이언트/기관명
- `description` (rich_text): 상세 설명
- `date` (datetime): 진행 날짜
- `image_url` (text): 이미지 URL
- `is_featured` (bool): 주요 레퍼런스 여부

## 🔌 RESTful API 사용법

### 기본 엔드포인트
```
GET    /tables/{table_name}              # 목록 조회
GET    /tables/{table_name}/{id}         # 단일 조회
POST   /tables/{table_name}              # 새 데이터 생성
PUT    /tables/{table_name}/{id}         # 전체 업데이트
PATCH  /tables/{table_name}/{id}         # 부분 업데이트
DELETE /tables/{table_name}/{id}         # 삭제
```

### 예제 코드

#### 1. 데이터 조회
```javascript
// 모든 리뷰 조회 (페이지네이션)
const response = await fetch('tables/reviews?page=1&limit=10&sort=-created_at');
const data = await response.json();
console.log(data.data); // 리뷰 배열

// 특정 리뷰 조회
const review = await fetch('tables/reviews/{review_id}');
const reviewData = await review.json();
```

#### 2. 데이터 생성
```javascript
// 새 문의 추가
const newInquiry = {
    name: "홍길동",
    email: "hong@example.com",
    phone: "010-1234-5678",
    subject: "강의 문의",
    message: "AI 활용 강의에 대해 문의드립니다.",
    status: "pending",
    inquiry_date: new Date().toISOString()
};

const response = await fetch('tables/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newInquiry)
});
const result = await response.json();
```

#### 3. 데이터 업데이트
```javascript
// 문의 상태 변경
const updateStatus = {
    status: "processing"
};

const response = await fetch('tables/inquiries/{inquiry_id}', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updateStatus)
});
```

#### 4. 데이터 삭제
```javascript
// 리뷰 삭제 (소프트 삭제)
await fetch('tables/reviews/{review_id}', {
    method: 'DELETE'
});
```

## 📥 데이터 백업 및 복원

### 백업 방법
1. **웹 인터페이스 사용**:
   - `data-manager.html` 페이지 접속
   - 원하는 테이블 선택
   - "내보내기" 버튼 클릭
   - JSON 파일 다운로드

2. **API 사용**:
```javascript
async function backupData(tableName) {
    const response = await fetch(`tables/${tableName}?limit=1000`);
    const data = await response.json();
    
    const backup = {
        tableName: tableName,
        backupDate: new Date().toISOString(),
        data: data.data
    };
    
    // JSON 파일로 저장
    const blob = new Blob([JSON.stringify(backup, null, 2)], 
                          { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tableName}_backup.json`;
    a.click();
}
```

### 복원 방법
백업된 JSON 데이터를 API를 통해 다시 업로드:
```javascript
async function restoreData(tableName, backupData) {
    for (const item of backupData.data) {
        await fetch(`tables/${tableName}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(item)
        });
    }
}
```

## 🛠️ 데이터 관리 팁

### 1. 문의 관리
- 새 문의는 자동으로 `pending` 상태
- 처리 중일 때 `processing`으로 변경
- 완료 후 `completed`로 변경

### 2. 리뷰 관리
- `is_visible: false`로 설정하여 특정 리뷰 숨김 가능
- 평점 1-5 사이 값만 허용
- 부적절한 리뷰는 삭제 또는 비공개 처리

### 3. 레퍼런스 관리
- `is_featured: true`로 중요 프로젝트 강조
- `image_url`은 외부 이미지 URL 사용 (Unsplash 등)
- 카테고리는 정해진 5가지 중 선택

## 🔒 보안 주의사항

1. **데이터 관리 페이지 보호**: 
   - `data-manager.html`은 관리자만 접근 가능하도록 설정
   - 필요시 인증 시스템 추가

2. **API 보안**:
   - 프로덕션 환경에서는 API 인증 추가 권장
   - CORS 설정 확인

3. **개인정보 보호**:
   - 문의 데이터의 개인정보는 안전하게 관리
   - 정기적으로 백업 수행

## 📞 문의

데이터베이스 사용 중 문제가 발생하면 개발자에게 문의하세요.