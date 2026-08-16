"use client";

import { useEffect, useRef, useState } from "react";

type AnimalMark = { id: number; x: number; y: number; animal: number; size: number; rotation: number };

const projects = [
  { id: "01", title: "拼多多男装创业\n数据驱动运营实践", type: "DATA ANALYSIS / OPERATION", year: "2026", image: "/portfolio-pinduoduo.png", gradient: "project-blue" },
  { id: "02", title: "财务共享系统\n费用模块建设项目", type: "SYSTEM DESIGN / FINANCE", year: "2026", image: "/portfolio-finance.png", gradient: "project-violet" },
];

const lifePhotos = ["/life-07.jpg", "/life-01.jpg", "/life-02.jpg", "/life-03.jpg", "/life-04.jpg", "/life-05.jpg", "/life-06.jpg"];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const [marks, setMarks] = useState<AnimalMark[]>([]);
  const [aboutProgress, setAboutProgress] = useState(0);
  const markId = useRef(0);
  const lastPoint = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (Math.hypot(x - lastPoint.current.x, y - lastPoint.current.y) < 82) return;
      lastPoint.current = { x, y };
      const id = ++markId.current;
      const next = { id, x, y, animal: id % 6, size: 78 + (id % 3) * 18, rotation: ((id * 13) % 18) - 9 };
      setMarks(current => [...current.slice(-7), next]);
      window.setTimeout(() => setMarks(current => current.filter(mark => mark.id !== id)), 1450);
    };
    const hero = heroRef.current;
    hero?.addEventListener("pointermove", move);
    return () => hero?.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!aboutRef.current) return;
      const rect = aboutRef.current.getBoundingClientRect();
      const distance = aboutRef.current.offsetHeight - window.innerHeight;
      setAboutProgress(Math.max(0, Math.min(1, -rect.top / Math.max(distance, 1))));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="回到顶部">WINNER<span>®</span></a>
        <div className="availability"><i /> AVAILABLE FOR SELECTED PROJECTS</div>
        <nav aria-label="主要导航"><a href="#work">作品</a><a href="#about">关于</a><a href="mailto:h2422920539@163.com">联系 ↗</a></nav>
      </header>

      <section id="top" className="hero" ref={heroRef}>
        <div className="hero-meta"><span>黄婉怡 / WINNER</span><span>INDEPENDENT DESIGNER</span><span>SHANGHAI · CN</span></div>
        <div className="hero-center">
          <p className="eyebrow">VISUAL · DIGITAL · EXPERIENCE</p>
          <h1><span>WINNER</span><br /><em>HUANG</em></h1>
          <div className="hero-tags"><span>hello! ×</span><b>data-driven</b><i>designer</i><i>at large</i></div>
          <p className="intro">用数据找到问题，<br />用设计讲清楚答案。</p>
        </div>
        <a className="scroll" href="#work">SCROLL TO EXPLORE <b>↓</b></a>
        <div className="animal-trail" aria-hidden="true">
          {marks.map(mark => (
            <span className={`animal animal-${mark.animal}`} key={mark.id} style={{ left: mark.x, top: mark.y, width: mark.size, height: mark.size * .72, transform: `translate(-50%,-50%) rotate(${mark.rotation}deg)` }} />
          ))}
        </div>
      </section>

      <section id="work" className="work">
        <div className="section-head"><p>SELECTED WORK / 2026</p><p>共 02 个项目</p></div>
        <div className="masonry">
          {projects.map((project, index) => (
            <article className={`project project-${index + 1}`} key={project.id} tabIndex={0}>
              <div className={`visual portfolio-visual ${project.gradient}`}>
                <span className="figure">FIG. {project.id}</span>
                <img src={project.image} alt={`${project.title.replace("\n", " ")} 项目展示`} />
                <span className="open">VIEW CASE ↗</span>
              </div>
              <div className="project-info"><h2>{project.title.split("\n").map((line, i) => <span key={i}>{line}</span>)}</h2><p>{project.type}<br/>{project.year}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-story" ref={aboutRef}>
        <div className="about-sticky" style={{ backgroundColor: `rgb(${Math.round(5 + aboutProgress * 88)}, ${Math.round(5 + aboutProgress * 91)}, ${Math.round(5 + aboutProgress * 94)})` }}>
          <p className="about-label">ABOUT WINNER / KEEP SCROLLING</p>
          <h2 className="life-motto"><span>勇敢一点，</span><span>失败相对</span><span>遗憾而言</span><span>不值一提。</span></h2>
          <div className="life-photos" aria-label="Winner 的日常照片">
            {lifePhotos.map((photo, index) => (
              <img className={aboutProgress >= (index + 1) / 9 ? "visible" : ""} src={photo} alt={`Winner 日常照片 ${index + 1}`} key={photo} />
            ))}
          </div>
          <span className="about-scroll">↓</span>
        </div>
      </section>

      <section className="about about-copy">
        <p className="eyebrow">ABOUT / 关于</p>
        <h2>生活大胆一点，<br/>设计也诚实一点。</h2>
        <div className="about-grid"><p>黄婉怡（Winner），关注数据分析、系统设计与数字体验。喜欢把复杂的信息整理成清楚、可信且好用的表达。</p><p>工作之外，我喜欢旅行、拍照、探索陌生的地方，也从真实生活里收集新的灵感。</p><a href="mailto:h2422920539@163.com">LET&apos;S MAKE SOMETHING<br/>h2422920539@163.com ↗</a></div>
      </section>

      <footer><span>© WINNER HUANG 2026</span><span>SHANGHAI · 31.2304° N</span><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
