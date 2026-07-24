import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",   // 브라우저 환경(DOM API)을 흉내 -> 브라우저 환경 흉내내는 것이 왜 필요하지? 
    globals: true,          // describe, it 등의 함수를 import 없이 쓰게 함 ?? describe, it 함수가 뭐이? 
  },
});
