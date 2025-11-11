import React from 'react';
import './App.css';

function App() {
    return (
        <div className="App">
            {/* Header */}
            <header className="header">
                <div className="container">
                    <h1 className="name">안송이</h1>
                    <p className="title">Backend Developer</p>
                    <div className="contact">
                        <a href="https://github.com/SSONG22" target="_blank" rel="noopener noreferrer">
                            <span>🔗 GitHub</span>
                        </a>
                        <a href="https://cheering99.tistory.com/" target="_blank" rel="noopener noreferrer">
                            <span>📝 Blog</span>
                        </a>
                        <span>📞 010-5607-0449</span>
                        <span>📧 annna0449@naver.com</span>
                    </div>
                </div>
            </header>

            {/* Introduce */}
            <section className="section introduce">
                <div className="container">
                    <h2 className="section-title">Introduce</h2>
                    <div className="intro-content">
                        <p>
                            안녕하세요, 백엔드 개발자 안송이입니다. 이커머스 회사에서 근무하며 서비스의 안정적 운영과 유지보수가 중요한 실제 구조에 대한 깊은 관심을 가지고 있습니다.
                        </p>
                        <p>
                            채팅 서비스의 서버 구조 개선 작업을 진행하여 메시지 발송 속도를 기존 대비 2.5배 향상 시켰습니다. 또한 메시지 발송 데이터의 흐름을 순환 구조에서 단방향으로 단순화함으로써, 운영중 발생하는 문제를 보다 신속하게 파악하고 해결할 수 있게 되었습니다.
                        </p>
                        <p>
                            그리고 짧은 시간 내에 초당 1500번의 트래픽션을 처리할 수 있는 웹 개발 서버를 개발하여 사용자의 앱 사용률을 증가에 크게 기여했습니다.
                        </p>
                        <p className="highlight">
                            부족한 점을 발견했을 때는 교육과 스터디를 통해 해결합니다. 코드 가독성이 아쉬웠던 것을 개달았을 때, TDD&CleanCode 교육을 들었으며, 우수한 평가를 받아 다음 기수 리뷰어로 활동했습니다.
                        </p>
                    </div>
                </div>
            </section>

            {/* Work Experience */}
            <section className="section experience">
                <div className="container">
                    <h2 className="section-title">Work Experiences</h2>
                    <div className="timeline">
                        <div className="timeline-item">
                            <div className="timeline-date">2022.06.27 ~ 재직중</div>
                            <div className="timeline-content">
                                <h3>11번가 엔터테인먼트개발팀 백엔드 / 메니저</h3>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-date">2020.10.08 ~ 2021.11.11</div>
                            <div className="timeline-content">
                                <h3>비바앤에스 개발팀 스마트팜 백엔드 / 주임</h3>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-date">2020.02.04 ~ 2020.07.31</div>
                            <div className="timeline-content">
                                <h3>워크브레인 강진자 앱 개발 / 전임</h3>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-date">2018.11.19 ~ 2019.11.25</div>
                            <div className="timeline-content">
                                <h3>제이솔루션 LG 전자 인공지능팀 협력직원 / 사원</h3>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-date">2017.08 ~ 2017.12</div>
                            <div className="timeline-content">
                                <h3>한국의학연구소(KMI) 전산실 운영팀 / 인턴</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills */}
            <section className="section skills">
                <div className="container">
                    <h2 className="section-title">Skill Set</h2>
                    <div className="skills-grid">
                        <div className="skill-category">
                            <h3>Backend</h3>
                            <div className="skill-tags">
                                <span className="skill-tag">Java (11, 17, 21)</span>
                                <span className="skill-tag">Spring Boot</span>
                                <span className="skill-tag">JPA</span>
                                <span className="skill-tag">Mybatis</span>
                            </div>
                        </div>
                        <div className="skill-category">
                            <h3>Database</h3>
                            <div className="skill-tags">
                                <span className="skill-tag">MySQL</span>
                                <span className="skill-tag">Redis</span>
                            </div>
                        </div>
                        <div className="skill-category">
                            <h3>Infrastructure</h3>
                            <div className="skill-tags">
                                <span className="skill-tag">AWS</span>
                                <span className="skill-tag">Docker</span>
                                <span className="skill-tag">Kafka</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section className="section projects">
                <div className="container">
                    <h2 className="section-title">Projects</h2>

                    <div className="project-card">
                        <div className="project-header">
                            <h3>채팅 서비스(11톡) 서버 운영</h3>
                            <span className="project-period">11번가 엔터테인먼트개발팀 (2022.06.27 ~)</span>
                        </div>
                        <div className="tech-stack">
                            Java(11, 17), Spring Boot(2.2.7, 3.0.5), MySQL, Mybatis, JPA, QueryDsl, Kafka, RabbitMQ, Redis
                        </div>
                        <ul className="project-details">
                            <li>프로젝트 소개: 고객과 셀러의 1:1 채팅 서비스스를 제공하며 고객에게 대량의 광고메시지와 알림 메시지를 발송하는 서비스 입니다.</li>
                            <li>셀러의 광고 메시지 대량 발송시 유실되는 문제를 해결하여 메시지 발송실패 건수를 0으로 개선</li>
                            <li>문자화를 통해 장애상황 대비, 안정적인 운영에 기여</li>
                        </ul>
                    </div>

                    <div className="project-card">
                        <div className="project-header">
                            <h3>채팅 서비스(11톡) 서버 구조 개선</h3>
                            <span className="project-period">11번가 엔터테인먼트개발팀 (2024.01.23 ~ 2024.04.06)</span>
                        </div>
                        <div className="tech-stack">
                            Java21, Spring Boot 3.2.1, MariaDB, JPA, Docker, Redis
                        </div>
                        <ul className="project-details">
                            <li>비지니스 로직과 성능을 고려하여 Message Queue 를 RabbitMQ 에서 Kafka 로 변경하여 발송 속도 2.5배 증가</li>
                            <li>불필요한 디자인 요소가 들어간 데이터 구조에서, 메시지 텔플릿과 및 디자인 요소를 제거하여 저장시켜 메시지 1건당 DB 데이터 Size 를 73% 감소</li>
                        </ul>
                    </div>

                    <div className="project-card">
                        <div className="project-header">
                            <h3>엘테크링 개임 시존2(11기디즈) 서버 개발</h3>
                            <span className="project-period">11번가 엔터테인먼트개발팀 (2024.01.23 ~ 2024.04.06)</span>
                        </div>
                        <div className="tech-stack">
                            Java21, Spring Boot 3.2.1, MariaDB, JPA, Docker, Redis
                        </div>
                        <ul className="project-details">
                            <li>프로젝트 소개: 고양이 육성 게임의 재미와 보상을 통해 고객의 앱 사용률을 증가시키도록 기획된 엘테크링 게임입니다.</li>
                            <li>개임 시나리오에 대한 서비스 로직을 점검하고 엣지 케이스를 고려하기 위해 테스트코드를 필수로 작성하여 안정적인 서비스 제공</li>
                            <li>20개의 API Spec 정의 및 개발을 빠르게 완료</li>
                        </ul>
                    </div>

                    <div className="project-card">
                        <div className="project-header">
                            <h3>스마트팜 웹 서버 운영/개발</h3>
                            <span className="project-period">비바앤에스 (2020.10.07 ~ 2021.11.09)</span>
                        </div>
                        <div className="tech-stack">
                            Java 8, Spring framework 5, MariaDB, Docker, Nginx, InfluxDB
                        </div>
                        <ul className="project-details">
                            <li>프로젝트 소개: 다양한 농가에 ICT를 접목시켜 원격으로 작물을 생육환경을 적정하게 유지하고 관리할 수 있도록 서비스를 제공합니다.</li>
                            <li>스마트팜 웹 서버 운영 및 API 개발</li>
                            <li>데이터 타입이 맞는 DB로 변경하여 DB 비용 절감</li>
                        </ul>
                    </div>

                    <div className="project-card">
                        <div className="project-header">
                            <h3>스포츠 NFT 쇼핑몰 서버 개발 (빗썸 테크 아카데미)</h3>
                            <span className="project-period">Virspit (2021.09.21 ~ 2021.10.13)</span>
                        </div>
                        <div className="tech-stack">
                            Java 11, Spring Boot 2.5.4, MariaDB, MongoDB, WebMVC, WebFlux, JPA, AWS, MSA, Docker Swagger
                        </div>
                        <ul className="project-details">
                            <li>프로젝트 소개: 스포츠 관련 NFT 상품을 웹 관리자가 판매, 회원이 구매하는 서비스를 제공합니다.</li>
                            <li>기능별로 서버를 분리(조회와 업데이트 분리)하여 트래픽이 많은 곳에 서버를 효율적으로 관리할 수 있도록 설게 및 개발</li>
                            <li>Feign Client를 사용해 서버간 필요한 정보 통신</li>
                            <li>Kafka 로 Product 데이터를 Consume 하여 업데이트 하도록 구현</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Education */}
            <section className="section education">
                <div className="container">
                    <h2 className="section-title">Education</h2>
                    <div className="education-list">
                        <div className="education-item">
                            <h3>한성대학교 컴퓨터 공학부 졸업</h3>
                            <p>2013.03 ~ 2018.02</p>
                        </div>
                        <div className="education-item">
                            <h3>동국대부속여자고등학교 졸업</h3>
                            <p>2009.03 ~ 2012.03</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Certificate */}
            <section className="section certificate">
                <div className="container">
                    <h2 className="section-title">Certificate</h2>
                    <div className="certificate-item">
                        <span className="badge">🏆 정보처리기사</span>
                        <span className="date">2017.5.26</span>
                    </div>
                </div>
            </section>

            {/* Activity */}
            <section className="section activity">
                <div className="container">
                    <h2 className="section-title">Activity</h2>
                    <div className="activity-list">
                        <div className="activity-item">
                            <span className="period">2021.11 ~ 2021.12</span>
                            <span>next-step TDD&CleanCode 13기 리뷰어</span>
                        </div>
                        <div className="activity-item">
                            <span className="period">2021.08.16 ~ 2021.10.8</span>
                            <span>빗썸 테크 아카데미 교육생</span>
                        </div>
                        <div className="activity-item">
                            <span className="period">2021.07 ~ 2021.09</span>
                            <span>next-step TDD&CleanCode 12기 교육생</span>
                        </div>
                        <div className="activity-item">
                            <span className="period">2019.10 ~ 2019.12</span>
                            <span>Groom 데벨업 시즌1 수료</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <p>© 2024 안송이 Portfolio. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export default App;