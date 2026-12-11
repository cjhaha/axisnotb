# axisnotb

아끼는 책, 음악, 장소를 소개하는 한 페이지 홈페이지 — https://axisnotb.com

## 내용 고치기

- 책·음악·장소·오늘의 문장: `src/content.ts` (GitHub 웹에서 연필 아이콘으로 고친 뒤 Commit)
- 사이트 이름·설명·이메일·메뉴 등 설정: `src/site.config.ts`

`main`에 올리면 GitHub Actions가 자동으로 빌드해 1~2분 뒤 사이트에 반영됩니다.
반영이 안 되면 저장소 `Actions` 탭에서 빨간 ❌를 눌러 오류를 확인하세요.

## 내 컴퓨터에서 미리보기

```bash
npm install     # 처음 한 번
npm run dev     # http://localhost:4321
npm run build   # 배포용 빌드 (오류 확인용)
```
