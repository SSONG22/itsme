import React from 'react';
import './App.css';

function App() {
  return (
      <div className="App">
        <header className="App-header">
          <h1>👋 안녕하세요, 저는 백엔드 개발자 안송이 입니다.</h1>
          <p>Spring Boot · Clean Architecture · </p>
          <a
              className="App-link"
              href="https://github.com/ssong22"
              target="_blank"
              rel="noopener noreferrer"
          >
            GitHub 프로필 보기
          </a>
        </header>

        <section>
          <h2>📂 프로젝트</h2>
          <ul>
            <li>상품 상세 API 개선 (11번가)</li>
            <li>추천 상품 로직 리팩토링 (ViewedTogetherService)</li>
            <li>Redis 기반 캐싱 구조 최적화</li>
          </ul>
        </section>

        <section>
          <h2>💡 기술 스택</h2>
          <p>Java · Spring Boot 3.2 · Redis · Docker · AWS</p>
        </section>
      </div>
  );
}

export default App;
