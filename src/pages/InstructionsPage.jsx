import usePageMeta from '../hooks/usePageMeta';
import SiteFooter from '../components/layout/SiteFooter';

export default function InstructionsPage() {
  usePageMeta({
    title: 'Instruction - Kaze - React website template',
    description:
      'Documentation page for the Kaze React template with setup instructions, customization tips, and guidance for using the template.',
  });
  return (
    <>
      <section className="main-section">
        <div className="w-layout-blockcontainer main-container full-width w-container">
          <div className="wrapper-isntructions">
            <div className="wrapper-utility-all license">
              <div className="text-head-instructions">
                <h1 className="text-l">Instructions</h1>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="main-section instructions">
        <div className="w-layout-blockcontainer main-container full-width w-container">
          <div className="inner-list-instructions">
            <div className="step-instructions heading">
              <div className="descriptions-instrcutions">
                <div className="text-xxs">
                  This template uses GSAP (GreenSock Animation Platform) to create smooth, high-performance animations
                  across multiple sections of the website. All GSAP scripts are written in pure JavaScript and organized
                  for easy customization, allowing you to adjust animation speed, direction, easing, triggers, and
                  timing without affecting the overall structure.
                  <br />
                  <br />
                  <br />
                  Each animation includes clear comments to help you understand how it works, making it simple to modify
                  or extend the interactions to match your project's needs while remaining fully compatible with React.
                </div>
              </div>
            </div>
            <div className="step-instructions content">
              <div className="title-step">
                <div className="text-m">Lenis Script Documentation</div>
              </div>
              <div className="text-xxs">
                This script integrates Lenis, a modern smooth-scrolling library, with GSAP (GreenSock Animation
                Platform) and ScrollTrigger. It provides an ultra-smooth, high-performance scrolling experience while
                ensuring all scroll-driven animations stay perfectly synchronized. By routing Lenis's
                requestAnimationFrame (raf) through GSAP's internal ticker and disabling lag smoothing, the setup
                prevents jitter and maintains precise scroll position tracking across all devices.
              </div>
              <div className="wrapper-key-feature">
                <div className="text-xxs">Key Features :</div>
                <ul role="list">
                  <li>
                    <div className="text-xxs">
                      Smooth Scrolling: Delivers continuous, fluid scrolling using inertia (lerp: 0.1).
                    </div>
                  </li>
                  <li>
                    <div className="text-xxs">
                      GSAP Synchronization: Keeps ScrollTrigger updates aligned with Lenis's custom scroll frame.
                    </div>
                  </li>
                  <li>
                    <div className="text-xxs">
                      Lag Smoothing Override: Eliminates animation jumps during sudden frame drops or window
                      re-focusing.
                    </div>
                  </li>
                </ul>
              </div>
              <pre
                className="code-block w-code-block"
                style={{
                  display: 'block',
                  overflowX: 'auto',
                  background: '#2b2b2b',
                  color: '#f8f8f2',
                  padding: '0.5em',
                }}
              >
                <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                  <span>
                    <span>{'<!-- =========================================================\n'}</span>
                  </span>
                  <span>{'     LENIS SMOOTH SCROLL\n'}</span>
                  <span>{'     ---------------------------------------------------------\n'}</span>
                  <span>{'     Lenis handles smooth scrolling and is synchronized\n'}</span>
                  <span>
                    <span>{'     '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'with'}</span>
                    <span>{' GSAP ScrollTrigger.\n'}</span>
                  </span>
                  <span>{'     ========================================================= -->\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span />
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'<'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'script'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {' '}
                    </span>
                    <span className="xml hljs-attr" style={{ color: '#ffa07a' }}>
                      {'src'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'='}
                    </span>
                    <span className="xml" style={{ color: '#abe338' }}>
                      {'"https://unpkg.com/lenis@1.3.4/dist/lenis.min.js"'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'>'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'</'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'script'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'>'}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span />
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'<'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'link'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {' '}
                    </span>
                    <span className="xml hljs-attr" style={{ color: '#ffa07a' }}>
                      {'rel'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'='}
                    </span>
                    <span className="xml" style={{ color: '#abe338' }}>
                      {'"stylesheet"'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {' '}
                    </span>
                    <span className="xml hljs-attr" style={{ color: '#ffa07a' }}>
                      {'href'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'='}
                    </span>
                    <span className="xml" style={{ color: '#abe338' }}>
                      {'"https://unpkg.com/lenis@1.3.4/dist/lenis.css"'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'/>'}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span />
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'<'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'script'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'>'}
                    </span>
                    <span className="xml javascript">{'\n'}</span>
                  </span>
                  <span>
                    <span className="xml javascript">{'  '}</span>
                    <span className="xml javascript" style={{ color: '#d4d0ab' }}>
                      {'// Initialize Lenis smooth scrolling'}
                    </span>
                    <span className="xml javascript">{'\n'}</span>
                  </span>
                  <span>
                    <span className="xml javascript">{'  '}</span>
                    <span className="xml javascript" style={{ color: '#dcc6e0' }}>
                      {'const'}
                    </span>
                    <span className="xml javascript">{' lenis = '}</span>
                    <span className="xml javascript" style={{ color: '#dcc6e0' }}>
                      {'new'}
                    </span>
                    <span className="xml javascript">{' Lenis({\n'}</span>
                  </span>
                  <span>
                    <span className="xml javascript">{'    '}</span>
                    <span className="xml javascript hljs-attr">{'smooth'}</span>
                    <span className="xml javascript">{': '}</span>
                    <span className="xml javascript" style={{ color: '#f5ab35' }}>
                      {'true'}
                    </span>
                    <span className="xml javascript">{',\n'}</span>
                  </span>
                  <span>
                    <span className="xml javascript">{'    '}</span>
                    <span className="xml javascript hljs-attr">{'lerp'}</span>
                    <span className="xml javascript">{': '}</span>
                    <span className="xml javascript" style={{ color: '#f5ab35' }}>
                      {'0.1'}
                    </span>
                    <span className="xml javascript">{',\n'}</span>
                  </span>
                  <span>
                    <span className="xml javascript">{'    '}</span>
                    <span className="xml javascript hljs-attr">{'wheelMultiplier'}</span>
                    <span className="xml javascript">{': '}</span>
                    <span className="xml javascript" style={{ color: '#f5ab35' }}>
                      {'0.75'}
                    </span>
                    <span className="xml javascript">{',\n'}</span>
                  </span>
                  <span>
                    <span className="xml javascript">{'    '}</span>
                    <span className="xml javascript hljs-attr">{'infinite'}</span>
                    <span className="xml javascript">{': '}</span>
                    <span className="xml javascript" style={{ color: '#f5ab35' }}>
                      {'false'}
                    </span>
                    <span className="xml javascript">{',\n'}</span>
                  </span>
                  <span>{'  });\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span className="xml javascript">{'  '}</span>
                    <span className="xml javascript" style={{ color: '#d4d0ab' }}>
                      {'// Keep ScrollTrigger synchronized with Lenis'}
                    </span>
                    <span className="xml javascript">{'\n'}</span>
                  </span>
                  <span>
                    <span className="xml javascript">{'  lenis.on('}</span>
                    <span className="xml javascript" style={{ color: '#abe338' }}>
                      {'"scroll"'}
                    </span>
                    <span className="xml javascript">{', ScrollTrigger.update);\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span className="xml javascript">{'  '}</span>
                    <span className="xml javascript" style={{ color: '#d4d0ab' }}>
                      {'// Run Lenis through the GSAP ticker'}
                    </span>
                    <span className="xml javascript">{'\n'}</span>
                  </span>
                  <span>
                    <span className="xml javascript">{'  gsap.ticker.add('}</span>
                    <span className="xml javascript hljs-function">{'('}</span>
                    <span className="xml javascript hljs-function" style={{ color: '#f5ab35' }}>
                      {'time'}
                    </span>
                    <span className="xml javascript hljs-function">{') =>'}</span>
                    <span className="xml javascript">{' {\n'}</span>
                  </span>
                  <span>
                    <span className="xml javascript">{'    lenis.raf(time * '}</span>
                    <span className="xml javascript" style={{ color: '#f5ab35' }}>
                      {'1000'}
                    </span>
                    <span className="xml javascript">{');\n'}</span>
                  </span>
                  <span>{'  });\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span className="xml javascript">{'  '}</span>
                    <span className="xml javascript" style={{ color: '#d4d0ab' }}>
                      {'// Disable GSAP lag smoothing for consistent scroll synchronization'}
                    </span>
                    <span className="xml javascript">{'\n'}</span>
                  </span>
                  <span>
                    <span className="xml javascript">{'  gsap.ticker.lagSmoothing('}</span>
                    <span className="xml javascript" style={{ color: '#f5ab35' }}>
                      {'0'}
                    </span>
                    <span className="xml javascript">{');\n'}</span>
                  </span>
                  <span>
                    <span className="xml javascript" />
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'</'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'script'}
                    </span>
                    <span className="xml" style={{ color: '#ffa07a' }}>
                      {'>'}
                    </span>
                  </span>
                </code>
              </pre>
              <div className="wrapper-key-feature">
                <div className="text-ms">A. How to Edit Lenis Animations</div>
                <div className="text-xxs">
                  You can adjust the smooth scroll performance and GSAP integration behavior directly in the script
                  using these key parameters:
                </div>
                <ol role="list">
                  <li>
                    <div className="text-xxs">Lenis Smooth Scroll Settings:</div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' lenis = '}</span>
                          <span style={{ color: '#dcc6e0' }}>{'new'}</span>
                          <span>{' Lenis({\n'}</span>
                        </span>
                        <span>
                          <span>{'  '}</span>
                          <span className="hljs-attr">{'smooth'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#f5ab35' }}>{'true'}</span>
                          <span>{',          '}</span>
                          <span style={{ color: '#d4d0ab' }}>
                            {'// Enables/disables smooth scrolling (true/false)'}
                          </span>
                          <span>{'\n'}</span>
                        </span>
                        <span>
                          <span>{'  '}</span>
                          <span className="hljs-attr">{'lerp'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#f5ab35' }}>{'0.1'}</span>
                          <span>{',             '}</span>
                          <span style={{ color: '#d4d0ab' }}>
                            {'// Scroll interpolation/smoothness (lower values = smoother/slower catch-up)'}
                          </span>
                          <span>{'\n'}</span>
                        </span>
                        <span>
                          <span>{'  '}</span>
                          <span className="hljs-attr">{'wheelMultiplier'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#f5ab35' }}>{'0.75'}</span>
                          <span>{', '}</span>
                          <span style={{ color: '#d4d0ab' }}>{'// Mouse wheel scroll speed multiplier'}</span>
                          <span>{'\n'}</span>
                        </span>
                        <span>
                          <span>{'  '}</span>
                          <span className="hljs-attr">{'infinite'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#f5ab35' }}>{'false'}</span>
                          <span>{',       '}</span>
                          <span style={{ color: '#d4d0ab' }}>{'// Enables or disables infinite looping scroll'}</span>
                          <span>{'\n'}</span>
                        </span>
                        <span>{'});'}</span>
                      </code>
                    </pre>
                  </li>
                  <li>
                    <div className="text-xxs">GSAP Ticker & Lag Smoothing:</div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span style={{ color: '#d4d0ab' }}>
                            {"// Disables GSAP's lag smoothing to ensure GSAP and Lenis tick on the exact same frame"}
                          </span>
                          <span>{'\n'}</span>
                        </span>
                        <span>
                          <span>{'gsap.ticker.lagSmoothing('}</span>
                          <span style={{ color: '#f5ab35' }}>{'0'}</span>
                          <span>{');'}</span>
                        </span>
                      </code>
                    </pre>
                  </li>
                </ol>
              </div>
              <div className="wrapper-key-feature">
                <div className="text-ms">B. Removing GSAP Animations</div>
                <div className="text-xxs">
                  If you want to modify or remove the GSAP synchronization while keeping Lenis smooth scroll, follow
                  these steps:
                </div>
                <ol role="list">
                  <li>
                    <div className="text-xxs">
                      To disable GSAP synchronization entirely while keeping basic Lenis smooth scrolling, remove or
                      comment out the GSAP integration lines:
                    </div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span style={{ color: '#d4d0ab' }}>{'// Remove or comment out these lines:'}</span>
                          <span>{'\n'}</span>
                        </span>
                        <span>{'\n'}</span>
                        <span>
                          <span />
                          <span style={{ color: '#d4d0ab' }}>{'// lenis.on("scroll", ScrollTrigger.update);'}</span>
                          <span>{'\n'}</span>
                        </span>
                        <span>
                          <span />
                          <span style={{ color: '#d4d0ab' }}>
                            {'// gsap.ticker.add((time) => { lenis.raf(time * 1000); });'}
                          </span>
                          <span>{'\n'}</span>
                        </span>
                        <span>
                          <span />
                          <span style={{ color: '#d4d0ab' }}>{'// gsap.ticker.lagSmoothing(0);'}</span>
                        </span>
                      </code>
                    </pre>
                  </li>
                  <li>
                    <div className="text-xxs">
                      Replace the ticker update with standard requestAnimationFrame logic to keep Lenis running
                      independently:
                    </div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span className="hljs-function" style={{ color: '#dcc6e0' }}>
                            {'function'}
                          </span>
                          <span className="hljs-function"> </span>
                          <span className="hljs-function" style={{ color: '#00e0e0' }}>
                            {'raf'}
                          </span>
                          <span className="hljs-function">{'('}</span>
                          <span className="hljs-function" style={{ color: '#f5ab35' }}>
                            {'time'}
                          </span>
                          <span className="hljs-function">{') '}</span>
                          <span>{'{\n'}</span>
                        </span>
                        <span>{'  lenis.raf(time);\n'}</span>
                        <span>{'  requestAnimationFrame(raf);\n'}</span>
                        <span>{'}\n'}</span>
                        <span>{'requestAnimationFrame(raf);'}</span>
                      </code>
                    </pre>
                  </li>
                </ol>
              </div>
            </div>
            <div className="step-instructions content">
              <div className="title-step">
                <div className="text-m">Philosophy Scroll Animation Documentation</div>
              </div>
              <div className="text-xxs">
                This script creates an interactive philosophy section using
                <strong>GSAP and ScrollTrigger</strong>. It combines two scroll-driven effects: animated SVG lines that
                bend according to the scroll direction, and philosophy blocks that rotate with momentum as the user
                scrolls.
              </div>
              <div className="wrapper-key-feature">
                <div className="text-xxs">Key Features :</div>
                <ul role="list">
                  <li>
                    <div className="text-xxs">
                      <strong>Directional Bend:</strong>
                      SVG philosophy lines bend left or right depending on the user's scroll direction.
                    </div>
                  </li>
                  <li>
                    <div className="text-xxs">
                      <strong>Automatic Line Reset:</strong>
                      Lines smoothly return to their original straight position when scrolling stops.
                    </div>
                  </li>
                  <li>
                    <div className="text-xxs">
                      <strong>Momentum Rotation:</strong>
                      Philosophy blocks rotate according to the direction of scrolling.
                    </div>
                  </li>
                  <li>
                    <div className="text-xxs">
                      <strong>Rotation Limit:</strong>
                      Prevents blocks from rotating beyond the defined maximum range.
                    </div>
                  </li>
                  <li>
                    <div className="text-xxs">
                      <strong>Friction Effect:</strong>
                      Creates a smooth deceleration after scrolling stops.
                    </div>
                  </li>
                  <li>
                    <div className="text-xxs">
                      <strong>GSAP Ticker:</strong>
                      Continuously updates block rotation for fluid motion.
                    </div>
                  </li>
                  <li>
                    <div className="text-xxs">
                      <strong>ScrollTrigger:</strong>
                      Controls when the philosophy animation becomes active within the viewport.
                    </div>
                  </li>
                </ul>
              </div>
              <pre
                className="code-block w-code-block"
                style={{
                  display: 'block',
                  overflowX: 'auto',
                  background: '#2b2b2b',
                  color: '#f8f8f2',
                  padding: '0.5em',
                }}
              >
                <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                  <span>
                    <span>{'<script>\n'}</span>
                  </span>
                  <span>{'  gsap.registerPlugin(ScrollTrigger);\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ========================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// BEND LINE'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ========================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                    <span>{' paths = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'document'}</span>
                    <span>{'.querySelectorAll('}</span>
                    <span style={{ color: '#abe338' }}>{"'.philosophy-line'"}</span>
                    <span>{');\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                    <span>{' bendAmount = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'35'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'let'}</span>
                    <span>{' lastDirection = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'0'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'let'}</span>
                    <span>{' debounce;\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                    <span>{' straightD = '}</span>
                    <span style={{ color: '#abe338' }}>{"'M20,0 Q20,132.75 20,265.5'"}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                    <span>{' rightD = '}</span>
                    <span style={{ color: '#abe338' }}>{'`M20,0 Q'}</span>
                    <span className="hljs-subst" style={{ color: '#abe338' }}>
                      {'${'}
                    </span>
                    <span className="hljs-subst" style={{ color: '#f5ab35' }}>
                      {'20'}
                    </span>
                    <span className="hljs-subst" style={{ color: '#abe338' }}>
                      {' + bendAmount}'}
                    </span>
                    <span style={{ color: '#abe338' }}>{',132.75 20,265.5`'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                    <span>{' leftD = '}</span>
                    <span style={{ color: '#abe338' }}>{'`M20,0 Q'}</span>
                    <span className="hljs-subst" style={{ color: '#abe338' }}>
                      {'${'}
                    </span>
                    <span className="hljs-subst" style={{ color: '#f5ab35' }}>
                      {'20'}
                    </span>
                    <span className="hljs-subst" style={{ color: '#abe338' }}>
                      {' - bendAmount}'}
                    </span>
                    <span style={{ color: '#abe338' }}>{',132.75 20,265.5`'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ========================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ROTATE BLOCK'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ========================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                    <span>{' blocks = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'document'}</span>
                    <span>{'.querySelectorAll('}</span>
                    <span style={{ color: '#abe338' }}>{"'.block-line-philosophy'"}</span>
                    <span>{');\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                    <span>{' rotationSpeed = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'70'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                    <span>{' rotationRange = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'1420'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// Semakin mendekati 1 = semakin lama berhenti'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                    <span>{' friction = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'0.96'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'let'}</span>
                    <span>{' rotationVelocity = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'0'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'let'}</span>
                    <span>{' scrollDirection = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'0'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ========================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// INITIAL BLOCK SETUP'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ========================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  blocks.forEach('}</span>
                    <span className="hljs-function">{'('}</span>
                    <span className="hljs-function" style={{ color: '#f5ab35' }}>
                      {'el'}
                    </span>
                    <span className="hljs-function">{') =>'}</span>
                    <span>{' {\n'}</span>
                  </span>
                  <span>
                    <span>{'    el._baseAngle = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'parseFloat'}</span>
                    <span>{'(el.getAttribute('}</span>
                    <span style={{ color: '#abe338' }}>{"'data-angle'"}</span>
                    <span>{')) || '}</span>
                    <span style={{ color: '#f5ab35' }}>{'0'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>{'    el._currentAngle = el._baseAngle;\n'}</span>
                  <span>{'\n'}</span>
                  <span>{'    gsap.set(el, {\n'}</span>
                  <span>
                    <span>{'      '}</span>
                    <span className="hljs-attr">{'rotation'}</span>
                    <span>{': el._baseAngle,\n'}</span>
                  </span>
                  <span>
                    <span>{'      '}</span>
                    <span className="hljs-attr">{'transformOrigin'}</span>
                    <span>{': '}</span>
                    <span style={{ color: '#abe338' }}>{"'50% 100%'"}</span>
                    <span>{',\n'}</span>
                  </span>
                  <span>{'    });\n'}</span>
                  <span>{'  });\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ========================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// SCROLL TRIGGER'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ========================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'  '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'if'}</span>
                    <span>{' (paths.length || blocks.length) {\n'}</span>
                  </span>
                  <span>{'    ScrollTrigger.create({\n'}</span>
                  <span>
                    <span>{'      '}</span>
                    <span className="hljs-attr">{'trigger'}</span>
                    <span>{': '}</span>
                    <span style={{ color: '#abe338' }}>{"'.wrapper-philosophy'"}</span>
                    <span>{',\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'      '}</span>
                    <span className="hljs-attr">{'start'}</span>
                    <span>{': '}</span>
                    <span style={{ color: '#abe338' }}>{"'top bottom'"}</span>
                    <span>{',\n'}</span>
                  </span>
                  <span>
                    <span>{'      '}</span>
                    <span className="hljs-attr">{'end'}</span>
                    <span>{': '}</span>
                    <span style={{ color: '#abe338' }}>{"'bottom top'"}</span>
                    <span>{',\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ====================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ON UPDATE'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ====================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'      '}</span>
                    <span className="hljs-attr">{'onUpdate'}</span>
                    <span>{': '}</span>
                    <span className="hljs-function">{'('}</span>
                    <span className="hljs-function" style={{ color: '#f5ab35' }}>
                      {'self'}
                    </span>
                    <span className="hljs-function">{') =>'}</span>
                    <span>{' {\n'}</span>
                  </span>
                  <span>{'        scrollDirection = self.direction;\n'}</span>
                  <span>{'\n'}</span>
                  <span>{'        rotationVelocity = scrollDirection * rotationSpeed;\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==================================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// BEND LINE'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==================================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'if'}</span>
                    <span>{' (paths.length && self.direction !== lastDirection) {\n'}</span>
                  </span>
                  <span>{'          lastDirection = self.direction;\n'}</span>
                  <span>{'\n'}</span>
                  <span>{'          gsap.to(paths, {\n'}</span>
                  <span>
                    <span>{'            '}</span>
                    <span className="hljs-attr">{'duration'}</span>
                    <span>{': '}</span>
                    <span style={{ color: '#f5ab35' }}>{'0.5'}</span>
                    <span>{',\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'            '}</span>
                    <span className="hljs-attr">{'overwrite'}</span>
                    <span>{': '}</span>
                    <span style={{ color: '#abe338' }}>{"'auto'"}</span>
                    <span>{',\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'            '}</span>
                    <span className="hljs-attr">{'attr'}</span>
                    <span>{': {\n'}</span>
                  </span>
                  <span>
                    <span>{'              '}</span>
                    <span className="hljs-attr">{'d'}</span>
                    <span>{': self.direction === '}</span>
                    <span style={{ color: '#f5ab35' }}>{'1'}</span>
                    <span>{' ? rightD : leftD,\n'}</span>
                  </span>
                  <span>{'            },\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'            '}</span>
                    <span className="hljs-attr">{'ease'}</span>
                    <span>{': '}</span>
                    <span style={{ color: '#abe338' }}>{"'power2.out'"}</span>
                    <span>{',\n'}</span>
                  </span>
                  <span>{'          });\n'}</span>
                  <span>{'        }\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==================================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// RESET TIMER'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==================================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#f5ab35' }}>{'clearTimeout'}</span>
                    <span>{'(debounce);\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        debounce = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'setTimeout'}</span>
                    <span>{'('}</span>
                    <span className="hljs-function">{'() =>'}</span>
                    <span>{' {\n'}</span>
                  </span>
                  <span>{'          resetLine();\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'          scrollDirection = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'0'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>
                    <span>{'        }, '}</span>
                    <span style={{ color: '#f5ab35' }}>{'120'}</span>
                    <span>{');\n'}</span>
                  </span>
                  <span>{'      },\n'}</span>
                  <span>{'    });\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'    '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ======================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'    '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// RESET LINE'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'    '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ======================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'    '}</span>
                    <span className="hljs-function" style={{ color: '#dcc6e0' }}>
                      {'function'}
                    </span>
                    <span className="hljs-function"> </span>
                    <span className="hljs-function" style={{ color: '#00e0e0' }}>
                      {'resetLine'}
                    </span>
                    <span className="hljs-function">{'('}</span>
                    <span className="hljs-function">{') '}</span>
                    <span>{'{\n'}</span>
                  </span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'if'}</span>
                    <span>{' (!paths.length) '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'return'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>{'      gsap.to(paths, {\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span className="hljs-attr">{'duration'}</span>
                    <span>{': '}</span>
                    <span style={{ color: '#f5ab35' }}>{'0.6'}</span>
                    <span>{',\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span className="hljs-attr">{'overwrite'}</span>
                    <span>{': '}</span>
                    <span style={{ color: '#abe338' }}>{"'auto'"}</span>
                    <span>{',\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span className="hljs-attr">{'attr'}</span>
                    <span>{': {\n'}</span>
                  </span>
                  <span>
                    <span>{'          '}</span>
                    <span className="hljs-attr">{'d'}</span>
                    <span>{': straightD,\n'}</span>
                  </span>
                  <span>{'        },\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span className="hljs-attr">{'ease'}</span>
                    <span>{': '}</span>
                    <span style={{ color: '#abe338' }}>{"'power2.inOut'"}</span>
                    <span>{',\n'}</span>
                  </span>
                  <span>{'      });\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'      lastDirection = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'0'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>{'    }\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'    '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ======================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'    '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ROTATION LOOP'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'    '}</span>
                    <span style={{ color: '#d4d0ab' }}>
                      {'// ======================================================='}
                    </span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'    gsap.ticker.add('}</span>
                    <span className="hljs-function">{'() =>'}</span>
                    <span>{' {\n'}</span>
                  </span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'if'}</span>
                    <span>{' (!blocks.length) '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'return'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                    <span>{' dt = gsap.ticker.deltaRatio('}</span>
                    <span style={{ color: '#f5ab35' }}>{'60'}</span>
                    <span>{') / '}</span>
                    <span style={{ color: '#f5ab35' }}>{'60'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'      blocks.forEach('}</span>
                    <span className="hljs-function">{'('}</span>
                    <span className="hljs-function" style={{ color: '#f5ab35' }}>
                      {'el'}
                    </span>
                    <span className="hljs-function">{') =>'}</span>
                    <span>{' {\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==============================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// CURRENT OFFSET'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==============================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'let'}</span>
                    <span>{' offset = el._currentAngle - el._baseAngle;\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==============================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// APPLY ROTATION'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==============================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>{'        offset += rotationVelocity * dt;\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==============================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ROTATION LIMIT'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==============================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>{'        offset = gsap.utils.clamp(-rotationRange, rotationRange, offset);\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==============================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// SAVE ANGLE'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==============================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>{'        el._currentAngle = el._baseAngle + offset;\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==============================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// APPLY TRANSFORM'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'        '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==============================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>{'        gsap.set(el, {\n'}</span>
                  <span>
                    <span>{'          '}</span>
                    <span className="hljs-attr">{'rotation'}</span>
                    <span>{': el._currentAngle,\n'}</span>
                  </span>
                  <span>{'        });\n'}</span>
                  <span>{'      });\n'}</span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==================================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// FRICTION'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==================================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'      rotationVelocity *= '}</span>
                    <span style={{ color: '#f5ab35' }}>{'Math'}</span>
                    <span>{'.pow(friction, dt * '}</span>
                    <span style={{ color: '#f5ab35' }}>{'60'}</span>
                    <span>{');\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==================================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// STOP WHEN VERY SMALL'}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#d4d0ab' }}>{'// ==================================================='}</span>
                    <span>{'\n'}</span>
                  </span>
                  <span>{'\n'}</span>
                  <span>
                    <span>{'      '}</span>
                    <span style={{ color: '#dcc6e0' }}>{'if'}</span>
                    <span>{' ('}</span>
                    <span style={{ color: '#f5ab35' }}>{'Math'}</span>
                    <span>{'.abs(rotationVelocity) < '}</span>
                    <span style={{ color: '#f5ab35' }}>{'0.05'}</span>
                    <span>{') {\n'}</span>
                  </span>
                  <span>
                    <span>{'        rotationVelocity = '}</span>
                    <span style={{ color: '#f5ab35' }}>{'0'}</span>
                    <span>{';\n'}</span>
                  </span>
                  <span>{'      }\n'}</span>
                  <span>{'    });\n'}</span>
                  <span>{'  }\n'}</span>
                  <span>{'</script>'}</span>
                </code>
              </pre>
              <div className="wrapper-key-feature">
                <div className="text-ms">A. How to Edit Philosophy Animations</div>
                <div className="text-xxs">
                  You can customize the visual behavior of the Philosophy section directly in the script using the
                  parameters below.
                </div>
                <ol role="list">
                  <li>
                    <div className="text-xxs">Bend Line Settings</div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' bendAmount = '}</span>
                          <span style={{ color: '#f5ab35' }}>{'35'}</span>
                          <span>{'; '}</span>
                          <span style={{ color: '#d4d0ab' }}>{'//Higher value → stronger/more dramatic bend'}</span>
                          <span>{'\n'}</span>
                        </span>
                        <span>{'\n'}</span>
                        <span>
                          <span />
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' straightD = '}</span>
                          <span style={{ color: '#abe338' }}>{"'M20,0 Q20,132.75 20,265.5'"}</span>
                          <span>{';\n'}</span>
                        </span>
                        <span>
                          <span />
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' rightD = '}</span>
                          <span style={{ color: '#abe338' }}>{'`M20,0 Q'}</span>
                          <span className="hljs-subst" style={{ color: '#abe338' }}>
                            {'${'}
                          </span>
                          <span className="hljs-subst" style={{ color: '#f5ab35' }}>
                            {'20'}
                          </span>
                          <span className="hljs-subst" style={{ color: '#abe338' }}>
                            {' + bendAmount}'}
                          </span>
                          <span style={{ color: '#abe338' }}>{',132.75 20,265.5`'}</span>
                          <span>{';\n'}</span>
                        </span>
                        <span>
                          <span />
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' leftD = '}</span>
                          <span style={{ color: '#abe338' }}>{'`M20,0 Q'}</span>
                          <span className="hljs-subst" style={{ color: '#abe338' }}>
                            {'${'}
                          </span>
                          <span className="hljs-subst" style={{ color: '#f5ab35' }}>
                            {'20'}
                          </span>
                          <span className="hljs-subst" style={{ color: '#abe338' }}>
                            {' - bendAmount}'}
                          </span>
                          <span style={{ color: '#abe338' }}>{',132.75 20,265.5`'}</span>
                          <span>{';'}</span>
                        </span>
                      </code>
                    </pre>
                  </li>
                  <li>
                    <div className="text-xxs">Line Animation Duration</div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span style={{ color: '#dcc6e0' }}>{'if'}</span>
                          <span>{' (paths.length && self.direction !== lastDirection) {\n'}</span>
                        </span>
                        <span>{'  lastDirection = self.direction;\n'}</span>
                        <span>{'\n'}</span>
                        <span>{'  gsap.to(paths, {\n'}</span>
                        <span>
                          <span>{'    '}</span>
                          <span className="hljs-attr">{'duration'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#f5ab35' }}>{'0.5'}</span>
                          <span>{', '}</span>
                          <span style={{ color: '#d4d0ab' }}>{'//Lower value → faster response'}</span>
                          <span>{'\n'}</span>
                        </span>
                        <span>{'\n'}</span>
                        <span>
                          <span>{'    '}</span>
                          <span className="hljs-attr">{'overwrite'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#abe338' }}>{"'auto'"}</span>
                          <span>{',\n'}</span>
                        </span>
                        <span>{'\n'}</span>
                        <span>
                          <span>{'    '}</span>
                          <span className="hljs-attr">{'attr'}</span>
                          <span>{': {\n'}</span>
                        </span>
                        <span>
                          <span>{'      '}</span>
                          <span className="hljs-attr">{'d'}</span>
                          <span>{': self.direction === '}</span>
                          <span style={{ color: '#f5ab35' }}>{'1'}</span>
                          <span>{' ? rightD : leftD,\n'}</span>
                        </span>
                        <span>{'    },\n'}</span>
                        <span>{'\n'}</span>
                        <span>
                          <span>{'    '}</span>
                          <span className="hljs-attr">{'ease'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#abe338' }}>{"'power2.out'"}</span>
                          <span>{',\n'}</span>
                        </span>
                        <span>{'  });\n'}</span>
                        <span>{'}'}</span>
                      </code>
                    </pre>
                  </li>
                  <li>
                    <div className="text-xxs">Line Reset Duration</div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span className="hljs-function" style={{ color: '#dcc6e0' }}>
                            {'function'}
                          </span>
                          <span className="hljs-function"> </span>
                          <span className="hljs-function" style={{ color: '#00e0e0' }}>
                            {'resetLine'}
                          </span>
                          <span className="hljs-function">{'('}</span>
                          <span className="hljs-function">{') '}</span>
                          <span>{'{\n'}</span>
                        </span>
                        <span>
                          <span>{'  '}</span>
                          <span style={{ color: '#dcc6e0' }}>{'if'}</span>
                          <span>{' (!paths.length) '}</span>
                          <span style={{ color: '#dcc6e0' }}>{'return'}</span>
                          <span>{';\n'}</span>
                        </span>
                        <span>{'\n'}</span>
                        <span>{'  gsap.to(paths, {\n'}</span>
                        <span>
                          <span>{'    '}</span>
                          <span className="hljs-attr">{'duration'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#f5ab35' }}>{'0.6'}</span>
                          <span>{', '}</span>
                          <span style={{ color: '#d4d0ab' }}>{'//Lower value → faster response'}</span>
                          <span>{'\n'}</span>
                        </span>
                        <span>{'\n'}</span>
                        <span>
                          <span>{'    '}</span>
                          <span className="hljs-attr">{'overwrite'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#abe338' }}>{"'auto'"}</span>
                          <span>{',\n'}</span>
                        </span>
                        <span>{'\n'}</span>
                        <span>
                          <span>{'    '}</span>
                          <span className="hljs-attr">{'attr'}</span>
                          <span>{': {\n'}</span>
                        </span>
                        <span>
                          <span>{'      '}</span>
                          <span className="hljs-attr">{'d'}</span>
                          <span>{': straightD,\n'}</span>
                        </span>
                        <span>{'    },\n'}</span>
                        <span>{'\n'}</span>
                        <span>
                          <span>{'    '}</span>
                          <span className="hljs-attr">{'ease'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#abe338' }}>{"'power2.inOut'"}</span>
                          <span>{',\n'}</span>
                        </span>
                        <span>{'  });\n'}</span>
                        <span>{'\n'}</span>
                        <span>
                          <span>{'  lastDirection = '}</span>
                          <span style={{ color: '#f5ab35' }}>{'0'}</span>
                          <span>{';\n'}</span>
                        </span>
                        <span>{'}'}</span>
                      </code>
                    </pre>
                  </li>
                  <li>
                    <div className="text-xxs">Editing Block Rotation</div>
                    <div className="desc-step">
                      <div className="text-xxs">
                        The .block-line-philosophy elements rotate based on the user's scroll direction.
                      </div>
                    </div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' rotationSpeed = '}</span>
                          <span style={{ color: '#f5ab35' }}>{'70'}</span>
                          <span>{'; '}</span>
                          <span style={{ color: '#d4d0ab' }}>{'//Higher value → faster rotation'}</span>
                          <span>{'\n'}</span>
                        </span>
                        <span>
                          <span />
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' rotationRange = '}</span>
                          <span style={{ color: '#f5ab35' }}>{'1420'}</span>
                          <span>{'; '}</span>
                          <span style={{ color: '#d4d0ab' }}>
                            {'//Increasing the value allows the blocks to rotate further.'}
                          </span>
                          <span>{'\n'}</span>
                        </span>
                        <span>
                          <span />
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' friction = '}</span>
                          <span style={{ color: '#f5ab35' }}>{'0.96'}</span>
                          <span>{'; '}</span>
                          <span style={{ color: '#d4d0ab' }}>
                            {'//The closer the value is to 1, the longer the movement continues.'}
                          </span>
                        </span>
                      </code>
                    </pre>
                  </li>
                  <li>
                    <div className="text-xxs">Editing the Scroll Trigger</div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span>{'trigger: '}</span>
                          <span style={{ color: '#abe338' }}>{"'.wrapper-philosophy'"}</span>
                          <span>{', '}</span>
                          <span style={{ color: '#d4d0ab' }}>{'//Class of main trigger'}</span>
                          <span>{'\n'}</span>
                        </span>
                        <span>{'\n'}</span>
                        <span>
                          <span />
                          <span style={{ color: '#d4d0ab' }}>
                            {'//This makes the animation operate within a more restricted viewport area.'}
                          </span>
                          <span>{'\n'}</span>
                        </span>
                        <span>
                          <span />
                          <span className="hljs-attr">{'start'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#abe338' }}>{"'top bottom'"}</span>
                          <span>{',\n'}</span>
                        </span>
                        <span>
                          <span />
                          <span className="hljs-attr">{'end'}</span>
                          <span>{': '}</span>
                          <span style={{ color: '#abe338' }}>{"'bottom top'"}</span>
                          <span>{','}</span>
                        </span>
                      </code>
                    </pre>
                  </li>
                </ol>
              </div>
              <div className="wrapper-key-feature">
                <div className="text-ms">B. Removing the Bend Line Animation</div>
                <div className="text-xxs">
                  If you want to remove the
                  <strong>SVG line bending effect</strong>
                  while keeping the block rotation, remove or comment out the following parts:
                </div>
                <ol role="list">
                  <li>
                    <div className="text-xxs">Remove the line selector</div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' paths = '}</span>
                          <span style={{ color: '#f5ab35' }}>{'document'}</span>
                          <span>{'.querySelectorAll('}</span>
                          <span style={{ color: '#abe338' }}>{"'.philosophy-line'"}</span>
                          <span>{');'}</span>
                        </span>
                      </code>
                    </pre>
                  </li>
                  <li>
                    <div className="text-xxs">Remove the bend settings</div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' bendAmount = '}</span>
                          <span style={{ color: '#f5ab35' }}>{'35'}</span>
                          <span>{';\n'}</span>
                        </span>
                        <span>{'\n'}</span>
                        <span>
                          <span />
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' straightD = '}</span>
                          <span style={{ color: '#abe338' }}>{"'M20,0 Q20,132.75 20,265.5'"}</span>
                          <span>{';\n'}</span>
                        </span>
                        <span>
                          <span />
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' rightD = '}</span>
                          <span style={{ color: '#abe338' }}>{'`M20,0 Q'}</span>
                          <span className="hljs-subst" style={{ color: '#abe338' }}>
                            {'${'}
                          </span>
                          <span className="hljs-subst" style={{ color: '#f5ab35' }}>
                            {'20'}
                          </span>
                          <span className="hljs-subst" style={{ color: '#abe338' }}>
                            {' + bendAmount}'}
                          </span>
                          <span style={{ color: '#abe338' }}>{',132.75 20,265.5`'}</span>
                          <span>{';\n'}</span>
                        </span>
                        <span>
                          <span />
                          <span style={{ color: '#dcc6e0' }}>{'const'}</span>
                          <span>{' leftD = '}</span>
                          <span style={{ color: '#abe338' }}>{'`M20,0 Q'}</span>
                          <span className="hljs-subst" style={{ color: '#abe338' }}>
                            {'${'}
                          </span>
                          <span className="hljs-subst" style={{ color: '#f5ab35' }}>
                            {'20'}
                          </span>
                          <span className="hljs-subst" style={{ color: '#abe338' }}>
                            {' - bendAmount}'}
                          </span>
                          <span style={{ color: '#abe338' }}>{',132.75 20,265.5`'}</span>
                          <span>{';'}</span>
                        </span>
                      </code>
                    </pre>
                  </li>
                  <li>
                    <div className="text-xxs">
                      Remove the line animation inside
                      <code>{'onUpdate'}</code>
                    </div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span style={{ color: '#dcc6e0' }}>{'if'}</span>
                          <span>{' (paths.length && self.direction !== lastDirection) {\n'}</span>
                        </span>
                        <span>{'  ...\n'}</span>
                        <span>{'}'}</span>
                      </code>
                    </pre>
                  </li>
                  <li>
                    <div className="text-xxs">
                      Remove the
                      <code>{'resetLine()'}</code>
                      function
                    </div>
                    <pre
                      className="code-block padding w-code-block"
                      style={{
                        display: 'block',
                        overflowX: 'auto',
                        background: '#2b2b2b',
                        color: '#f8f8f2',
                        padding: '0.5em',
                      }}
                    >
                      <code className="language-javascript" style={{ whiteSpace: 'pre-wrap' }}>
                        <span>
                          <span className="hljs-function" style={{ color: '#dcc6e0' }}>
                            {'function'}
                          </span>
                          <span className="hljs-function"> </span>
                          <span className="hljs-function" style={{ color: '#00e0e0' }}>
                            {'resetLine'}
                          </span>
                          <span className="hljs-function">{'('}</span>
                          <span className="hljs-function">{') '}</span>
                          <span>{'{\n'}</span>
                        </span>
                        <span>{'  ...\n'}</span>
                        <span>{'}'}</span>
                      </code>
                    </pre>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
