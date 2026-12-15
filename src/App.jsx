import { useEffect, useRef, useState } from 'react';
import FallingText from './components/FallingText';
import FolderFloat from './components/FolderFloat';
import GlassSurface from './components/GlassSurface';
import GooeyNav from './components/GooeyNav';

const CONTAINERS = [
  [
    '#e5322d',
    '#a91f1b',
    '#ff7a73',
    ['PORT', 'FOLIO'],
    'SREYA',
    '01 / HELLO',
    'Hi, I’m <em>Sreya.</em>',
    '<p>B.Tech Computer Science &amp; Engineering student at St Thomas Institute for Science and Technology, Thiruvananthapuram (Roll No.: STI26CS098).</p>'
  ],
  [
    '#f26a1f',
    '#b84a10',
    '#ffa066',
    ['VAZHI', 'GO'],
    '02',
    '02 / EXPERIENCE',
    'Operation <em>Lead.</em>',
    '<p>Serving as Operation Lead at <b>VAZHIGO – AI-powered Urban Road Intelligence</b>, contributing to operational planning, team coordination &amp; project goals.</p>'
  ],
  [
    '#1d55d8',
    '#123a9c',
    '#7aa5ff',
    ['ABOUT', 'ME'],
    '03',
    '03 / EDUCATION',
    'Learning &amp; <em>growth.</em>',
    '<ul><li><b>B.Tech CSE (2026–2030)</b> · STIST, Thiruvananthapuram</li><li><b>Higher Secondary (2024–2026)</b> · GHSS Kuzhimathicadu, Kollam · 93.25</li></ul>'
  ],
  [
    '#f6b919',
    '#c08a0a',
    '#ffd23f',
    ['WORK', 'SHOPS'],
    '04',
    '04 / WORKSHOPS',
    'AICTE-<em>Eduskills.</em>',
    '<ul><li><b>Builders CloudConnect</b> · AWS Student Builder (Offline)</li><li><b>FutureX</b> · Workflow Automation with AI Agents</li><li><b>be10x</b> · AI Tools &amp; Claude Workshop</li></ul>'
  ],
  [
    '#97a1ad',
    '#6c7682',
    '#d5dbe3',
    ['INTER', 'ESTS'],
    '05',
    '05 / AREAS OF INTEREST',
    'Core <em>focus.</em>',
    '<div class="chips"><span>Web Design &amp; Development</span><span>Cloud Security</span><span>AI Workflow Automation</span><span>Claude &amp; AI Tools</span></div>'
  ],
  [
    '#e5322d',
    '#a91f1b',
    '#ff7a73',
    ['SOFT', 'SKILLS'],
    '06',
    '06 / SOFT SKILLS',
    'How I <em>work.</em>',
    '<div class="chips"><span>Problem Solving</span><span>Self-learning</span><span>Presentation</span><span>Adaptability</span></div>'
  ],
  [
    '#2546b8',
    '#172f80',
    '#93a9ff',
    ['SAY', 'HELLO'],
    '07',
    '07 / CONTACT',
    'Let’s <em>connect.</em>',
    '<p>Thiruvananthapuram, Kerala · +91-8089964370</p><a class="cta" href="mailto:sreyarajsand08@gmail.com">sreyarajsand08@gmail.com ↗</a>'
  ]
];

const PX = [
  [0.48, 0.66, -14, -24, 6],
  [0.13, 0.86, -16, 28, 16],
  [0.36, 0.9, -12, -20, -10],
  [0.6, 0.88, -14, 24, 12],
  [0.86, 0.86, -16, -30, -14],
  [0.25, 0.68, -14, 30, -12],
  [0.73, 0.68, -14, -26, 16]
];

const PP = [
  [0.5, 0.64],
  [0.17, 0.91],
  [0.5, 0.93],
  [0.84, 0.9],
  [0.2, 0.77],
  [0.52, 0.79],
  [0.82, 0.76]
];

const NAV_ITEMS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Workshops', href: '#workshops' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' }
];

const FOLDER_DETAILS = {
  STI26CS098: 'Roll No. STI26CS098 · B.Tech CSE at STIST',
  '93.25% HSE': '93.25 Score · GHSS Kuzhimathicadu, Kollam (2024–2026)',
  'VAZHIGO Lead': 'Operation Lead · AI-powered Urban Road Intelligence',
  'Web Design': 'Area of Interest · Web Design & Development',
  'Cloud Security': 'Area of Interest · Cloud Security & AWS Exposure',
  'AICTE-Eduskills': '3 Certified Technical Workshops (Oct–Nov 2026)'
};

export default function App() {
  const stageRef = useRef(null);
  const clawRef = useRef(null);
  const [activeNav, setActiveNav] = useState(0);
  const [folderNote, setFolderNote] = useState('Hover or click the folder to inspect highlights');

  useEffect(() => {
    const st = stageRef.current;
    const claw = clawRef.current;
    if (!st || !claw) return undefined;

    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers = new Set();
    let disposed = false;

    const B = CONTAINERS.map((d, i) => {
      const b = document.createElement('div');
      b.className = 'box';
      b.style.cssText = `--c:${d[0]};--k:${d[1]};--a:${d[2]}`;
      const lb = `<div class="lb">${d[3][0]}<br>${d[3][1]}</div>`;
      b.innerHTML = `<div class="f bk"></div><div class="f en el"></div><div class="f en er"></div><div class="f tp"></div><div class="f bt"></div>
<div class="wall" inert><div class="in"><div class="k">${d[5]}</div><h2 tabindex="-1">${d[6]}</h2>${d[7]}</div></div>
<div class="f fr"><div class="dor dA"><div class="o">${lb}</div><div class="i"></div></div><div class="dor dB"><div class="o">${lb}<div class="tg">${d[4]}</div></div><div class="i"></div></div>
<button class="btn" aria-label="Open ${d[3].join(' ')} container"></button></div>`;
      b.querySelector('.btn').onclick = () => go(i);
      st.appendChild(b);
      return b;
    });

    let W, H, M, pw, ph, pd, RY;
    let held = -1;
    let busy = 0;
    let q = null;

    const pos = i => (M ? PP : PX)[i];
    const px = i => pos(i)[0] * W;
    const Z = i => Math.round(pos(i)[1] * 100);
    const T = i => `perspective(1100px) rotateX(${PX[i][2]}deg) rotateY(${PX[i][3]}deg) rotateZ(${PX[i][4]}deg)`;
    const k = () => (M ? 2.25 : 1.95);
    const Lg = i => Math.max(30, pos(i)[1] * H - ph / 2 - RY - 44);
    const Lt = () => Math.max(30, H * 0.3 - (ph * k()) / 2 - 44 - RY);
    const tw = (ms, o) => {
      st.style.transitionDuration = `${RM ? 0 : ms}ms`;
      for (const p in o) st.style.setProperty(p, o[p]);
    };
    const sl = ms =>
      new Promise(resolve => {
        const id = setTimeout(() => {
          timers.delete(id);
          resolve();
        }, RM ? 0 : ms);
        timers.add(id);
      });

    function layout() {
      M = window.innerWidth <= 700;
      W = st.clientWidth;
      H = st.clientHeight;
      RY = M ? 24 : 46;
      pw = M ? Math.min(160, 0.36 * W) : Math.max(200, Math.min(310, 0.2 * W));
      ph = pw * (M ? 0.6 : 0.43);
      pd = pw * (M ? 0.56 : 0.4);
      st.style.setProperty('--pw', `${pw}px`);
      st.style.setProperty('--ph', `${ph}px`);
      st.style.setProperty('--pd', `${pd}px`);
      B.forEach((b, i) => {
        b.style.left = `${px(i)}px`;
        b.style.top = `${pos(i)[1] * H}px`;
        if (i !== held) {
          b.style.zIndex = Z(i);
          b.style.transform = T(i);
        }
      });
      const o = { '--cx': `${W / 2}px` };
      if (held >= 0) {
        Object.assign(o, {
          '--cw': `${pw * k()}px`,
          '--ch': `${ph * k()}px`,
          '--cd': `${pd * k()}px`,
          '--L': `${Lt()}px`
        });
      } else {
        Object.assign(o, {
          '--cw': `${pw}px`,
          '--ch': `${ph}px`,
          '--cd': `${pd}px`,
          '--L': '30px'
        });
      }
      tw(0, o);
    }

    async function run(i) {
      if (disposed) return;
      busy = 1;
      const b = B[i];
      if (held >= 0) {
        const h = B[held];
        const j = held;
        h.classList.remove('open');
        h.querySelector('.wall').inert = true;
        await sl(450);
        if (disposed) return;
        tw(850, { '--L': `${Lg(j)}px`, '--cx': `${px(j)}px`, '--cw': `${pw}px`, '--ch': `${ph}px`, '--cd': `${pd}px` });
        h.style.transform = T(j);
        await sl(850);
        if (disposed) return;
        h.classList.remove('held');
        h.style.zIndex = Z(j);
        held = -1;
        claw.classList.add('open');
        await sl(250);
        if (disposed) return;
      }
      claw.classList.add('open');
      tw(750, { '--cx': `${px(i)}px`, '--L': '30px' });
      await sl(750);
      if (disposed) return;
      tw(560, { '--L': `${Lg(i)}px` });
      await sl(560);
      if (disposed) return;
      claw.classList.remove('open');
      await sl(240);
      if (disposed) return;
      b.classList.add('held');
      b.style.zIndex = 250;
      held = i;
      tw(950, {
        '--cx': `${W / 2}px`,
        '--L': `${Lt()}px`,
        '--cw': `${pw * k()}px`,
        '--ch': `${ph * k()}px`,
        '--cd': `${pd * k()}px`
      });
      b.style.transform = 'perspective(1100px) rotateX(-7deg) rotateY(-11deg)';
      await sl(950);
      if (disposed) return;
      b.classList.add('open');
      b.querySelector('.wall').inert = false;
      await sl(750);
      if (disposed) return;
      b.querySelector('h2').focus({ preventScroll: true });
      busy = 0;
      const n = q;
      q = null;
      if (n !== null && n !== held) run(n);
    }

    function go(i) {
      if (busy) {
        q = i;
        return;
      }
      if (i === held) {
        B[i].querySelector('h2').focus({ preventScroll: true });
        return;
      }
      run(i);
    }

    const onKey = e => {
      if (e.key === 'Escape') go(0);
    };

    let resizeRaf = 0;
    const onResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        if (!disposed) layout();
      });
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize, { passive: true });
    layout();
    const startId = setTimeout(() => go(0), 500);
    timers.add(startId);

    return () => {
      disposed = true;
      cancelAnimationFrame(resizeRaf);
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      B.forEach(b => b.remove());
    };
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map(item => document.querySelector(item.href)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const idx = NAV_ITEMS.findIndex(item => item.href === `#${entry.target.id}`);
          if (idx >= 0) setActiveNav(idx);
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );
    sections.forEach(sec => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavChange = (index, item) => {
    setActiveNav(index);
    const target = item?.href ? document.querySelector(item.href) : null;
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header className="nav">
        <a className="logo" href="#" aria-label="Sreya S">
          sreya.s
        </a>
        <nav className="links" aria-label="Sections">
          <a href="#experience">Experience</a>
          <a href="#workshops">Workshops</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="talk" href="mailto:sreyarajsand08@gmail.com">
          Let’s Talk ↗
        </a>
      </header>

      <main className="stage" id="st" ref={stageRef}>
        <div className="depot" aria-hidden="true">
          SREYA’S DEPOT · <b>7 CONTAINERS</b> · 2026
        </div>
        <div className="bd" aria-hidden="true">
          PORTFOLIO
        </div>
        <div className="rail" aria-hidden="true" />
        <div className="claw open" id="claw" ref={clawRef} aria-hidden="true">
          <div className="carr" />
          <div className="rod" />
          <div className="fg fR">
            <i className="ar" />
            <i className="fn" />
          </div>
          <div className="fg fL">
            <i className="ar" />
            <i className="fn" />
          </div>
          <div className="hd" />
        </div>
        <div className="pill" aria-hidden="true">
          PICK A CONTAINER ↓
        </div>
      </main>

      <div className="portfolio-content" id="portfolio-content">
        <div className="pc-nav-sticky">
          <GooeyNav
            items={NAV_ITEMS}
            activeIndex={activeNav}
            onChange={handleNavChange}
            theme="dark"
            color="#ffd23f"
            activeTextColor="#0a1a4a"
            colors={['#ffd23f', '#7aa5ff', '#46b8ff']}
            size="md"
            frame={true}
            particleCount={14}
            spread={52}
            animationTime={580}
            gooeyness={0.55}
            wobble={0.5}
          />
        </div>

        <section className="pc-section" id="experience">
          <div className="pc-wrap">
            <div className="pc-head">
              <div>
                <div className="pc-kicker">01 / Experience &amp; Leadership</div>
                <h2>
                  Operational clarity,
                  <br />
                  built with <em>teamwork.</em>
                </h2>
              </div>
              <p>
                B.Tech Computer Science and Engineering student (Roll No.: STI26CS098) at St Thomas Institute for
                Science and Technology, Thiruvananthapuram.
              </p>
            </div>

            <div className="pc-lead-grid">
              <GlassSurface
                width="100%"
                height="auto"
                borderRadius={24}
                distortionScale={-120}
                displace={0.4}
                backgroundOpacity={0.14}
                className="pc-glass-card"
              >
                <div className="pc-glass-inner">
                  <div className="pc-badge-row">
                    <span className="pc-pill-tag">Operation Lead</span>
                    <span className="pc-pill-tag pc-pill-tag--sky">VAZHIGO</span>
                  </div>
                  <h3>Operation Lead at VAZHIGO – AI-powered Urban Road Intelligence</h3>
                  <p>
                    Serving as an operation lead in the VAZHIGO team, contributing to operational planning and team
                    coordination, and collaborating with team members to achieve project goals.
                  </p>
                </div>
              </GlassSurface>

              <div className="pc-folder-card">
                <FolderFloat
                  items={['STI26CS098', '93.25% HSE', 'VAZHIGO Lead', 'Web Design', 'Cloud Security', 'AICTE-Eduskills']}
                  label="Sreya S"
                  sublabel="Resume highlights"
                  trigger="hover"
                  closeOnSelect={false}
                  physics={true}
                  drift={0.5}
                  onSelect={value => setFolderNote(FOLDER_DETAILS[value] || value)}
                  folderColor="#123a9c"
                  frontColor="#1d55d8"
                  paperColor="#ffd23f"
                  itemColor="#ffffff"
                  itemTextColor="#0a1a4a"
                  labelColor="#ffffff"
                  width={210}
                  height={150}
                  spread={165}
                  lift={28}
                />
                <div className="pc-folder-caption">INTERACTIVE DOSSIER · DRAG &amp; PICK PILLS</div>
                <div className="pc-folder-selected">{folderNote}</div>
              </div>
            </div>
          </div>
        </section>

        <section className="pc-section pc-section--navy" id="workshops">
          <div className="pc-wrap">
            <div className="pc-head">
              <div>
                <div className="pc-kicker">02 / Workshops &amp; Technical Events</div>
                <h2>
                  Hands-on learning in
                  <br />
                  cloud &amp; <em>AI agents.</em>
                </h2>
              </div>
              <p>
                Technical workshops and industry events completed under AICTE-Eduskills across cloud computing, AI
                tools, and workflow automation.
              </p>
            </div>

            <div className="pc-workshops">
              <article className="pc-workshop-card">
                <div className="pc-workshop-meta">
                  <span>October 3, 2026</span>
                  <span className="pc-workshop-mode">Offline</span>
                </div>
                <h3>Builders CloudConnect: The Industry Nexus</h3>
                <div className="pc-workshop-org">AICTE-Eduskills</div>
                <ul>
                  <li>
                    Participated in a technical event organized by the AWS Student Builder group at RIET Vidhya Sadanam.
                  </li>
                  <li>Gained exposure to cloud computing and the technology industry.</li>
                </ul>
              </article>

              <article className="pc-workshop-card">
                <div className="pc-workshop-meta">
                  <span>October 31, 2026</span>
                  <span className="pc-workshop-mode">Online</span>
                </div>
                <h3>Workflow Automation with AI Agents – FutureX</h3>
                <div className="pc-workshop-org">AICTE-Eduskills</div>
                <ul>
                  <li>Attended a live session on AI-powered workflow automation.</li>
                  <li>Learned how AI agents automate tasks from input to execution.</li>
                  <li>Explored real-world applications of AI automation across industries.</li>
                </ul>
              </article>

              <article className="pc-workshop-card">
                <div className="pc-workshop-meta">
                  <span>November 7, 2026</span>
                  <span className="pc-workshop-mode">Online</span>
                </div>
                <h3>AI Tools and Claude Workshop – be10x</h3>
                <div className="pc-workshop-org">AICTE-Eduskills</div>
                <ul>
                  <li>Successfully completed a hands-on workshop on AI tools and Claude.</li>
                  <li>Learned to create presentations, analyse data, and perform coding and debugging using AI tools.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="pc-section" id="education">
          <div className="pc-wrap">
            <div className="pc-head">
              <div>
                <div className="pc-kicker">03 / Education</div>
                <h2>
                  Academic
                  <br />
                  <em>foundation.</em>
                </h2>
              </div>
              <p>Computer Science and Engineering undergraduate track following Higher Secondary honors in Kollam.</p>
            </div>

            <div className="pc-education">
              <article className="pc-school">
                <div className="pc-school-top">
                  <time>2026–2030</time>
                  <span className="pc-school-score">Roll No.: STI26CS098</span>
                </div>
                <h3>Bachelor of Technology in Computer Science and Engineering</h3>
                <p>St Thomas Institute for Science and Technology, Thiruvananthapuram</p>
              </article>

              <article className="pc-school">
                <div className="pc-school-top">
                  <time>2024–2026</time>
                  <span className="pc-school-score">Score: 93.25</span>
                </div>
                <h3>Higher Secondary Education</h3>
                <p>GHSS Kuzhimathicadu, Kollam</p>
              </article>
            </div>
          </div>
        </section>

        <section className="pc-section pc-section--navy" id="skills">
          <div className="pc-wrap">
            <div className="pc-head">
              <div>
                <div className="pc-kicker">04 / Interests &amp; Soft Skills</div>
                <h2>
                  Curious mind,
                  <br />
                  <em>adaptable</em> execution.
                </h2>
              </div>
              <p>
                Hover over the interactive tile box to drop the skills and drag them around — they spring back
                automatically.
              </p>
            </div>

            <div className="pc-skills-layout">
              <div className="pc-falling-box">
                <div className="pc-falling-bar">
                  <span>INTERACTIVE SKILL PHYSICS</span>
                  <span>HOVER TO DROP · DRAG TILES</span>
                </div>
                <div className="pc-falling-stage">
                  <FallingText
                    text="Web Design Development Cloud Security Problem Solving Self-learning Presentation Adaptability VAZHIGO AI-Agents Claude"
                    highlightWords={['Web', 'Cloud', 'Problem', 'VAZHIGO']}
                    trigger="hover"
                    variant="tiles"
                    fontSize="1rem"
                    gravity={0.95}
                    bounciness={0.35}
                    restoreDelay={3}
                    accentColor="#ffd23f"
                    theme="dark"
                  />
                </div>
              </div>

              <div className="pc-skill-groups">
                <div className="pc-skill-group">
                  <h3>Areas of Interest</h3>
                  <div className="pc-tags">
                    <span>Web Design and Development</span>
                    <span>Cloud Security</span>
                  </div>
                </div>

                <div className="pc-skill-group">
                  <h3>Soft Skills</h3>
                  <div className="pc-tags">
                    <span>Problem Solving</span>
                    <span>Self-learning</span>
                    <span>Presentation</span>
                    <span>Adaptability</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pc-section pc-contact" id="contact">
          <div className="pc-wrap">
            <GlassSurface
              width="100%"
              height="auto"
              borderRadius={26}
              distortionScale={-120}
              displace={0.45}
              backgroundOpacity={0.14}
              className="pc-contact-card"
            >
              <div className="pc-contact-inner">
                <div className="pc-contact-row">
                  <div>
                    <div className="pc-kicker">05 / Contact</div>
                    <h2>
                      Let’s build &amp; collaborate
                      <br />
                      <em>together.</em>
                    </h2>
                  </div>
                  <div className="pc-contact-links">
                    <a className="pc-email" href="mailto:sreyarajsand08@gmail.com">
                      sreyarajsand08@gmail.com ↗
                    </a>
                    <a className="pc-phone" href="tel:+918089964370">
                      +91-8089964370
                    </a>
                  </div>
                </div>

                <div className="pc-socials">
                  <a href="https://github.com/" target="_blank" rel="noreferrer">
                    GitHub Profile ↗
                  </a>
                  <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
                    LinkedIn Profile ↗
                  </a>
                  <a href="mailto:sreyarajsand08@gmail.com">Email ↗</a>
                  <a href="tel:+918089964370">Call +91-8089964370 ↗</a>
                </div>
              </div>
            </GlassSurface>

            <footer className="pc-footer">
              <span>Sreya S · Roll No.: STI26CS098</span>
              <span>St Thomas Institute for Science and Technology, Thiruvananthapuram · © 2026</span>
            </footer>
          </div>
        </section>
      </div>
    </>
  );
}
