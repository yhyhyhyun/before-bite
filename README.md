# 먹기 전 계산기 모바일 웹 MVP

다이어트 기록 앱이 아니라, 먹기 직전 칼로리와 운동 환산, 대체 음식을 빠르게 확인하는 모바일 웹 MVP입니다.

## 포함된 기능

- 음식 검색
- 유사어 매칭
- 음식 상세 결과
- 걷기, 러닝, 계단오르기 운동 환산
- 규칙 기반 대체 음식 추천
- 사진 업로드 후 후보 선택 UX 목업
- 최근 확인 기록
- 체중 기준 설정
- 광고 위치 목업

## 실행 방법

이 폴더에서 간단한 로컬 서버를 실행한 뒤 브라우저에서 접속합니다.

```bash
python3 -m http.server 5173
```

브라우저 주소:

```text
http://localhost:5173
```

## 다음 단계

1. Supabase에 `foods`, `food_aliases`, `substitute_foods`, `user_logs` 테이블 생성
2. `app.js`의 내장 음식 배열을 Supabase 조회로 교체
3. 사진 업로드 파일을 Supabase Storage에 저장
4. 후보 생성 부분만 제한적 비전 API로 교체
5. 광고 목업 영역을 실제 AdSense 또는 앱 전환 후 AdMob으로 교체
