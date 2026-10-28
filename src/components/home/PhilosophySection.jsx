import { useEffect, useRef } from 'react';
import { mountPhilosophy } from '../../animations/philosophy';

export default function PhilosophySection() {
  const ref = useRef(null);

  useEffect(() => mountPhilosophy(ref.current), []);

  return (
    <section ref={ref} className="main-section">
      <div className="w-layout-blockcontainer main-container full-width w-container">
        <div id="about" className="wrapper-philosophy">
          <div className="block-title-philosophy">
            <div className="text-ml">Refined & Bold Essential</div>
          </div>
          <div className="block-line-philosophy">
            <div className="line-philosophy v1">
              <div className="block-text-philosophy">
                <div className="wrapper-text-philosophy">
                  <div className="text-xs spacing">IDE</div>
                </div>
                <div className="text-xxs spacing">Ideas</div>
              </div>
              <div className="line-code w-embed">
                <svg
                  className="philosophy-line-svg"
                  viewBox="0 0 40 266"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path className="philosophy-line" d="M20,0 V265.5" stroke="url(#philosophy-paint-0)" />
                  <defs>
                    <linearGradient
                      id="philosophy-paint-0"
                      x1="20"
                      y1="0"
                      x2="20"
                      y2="265.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#A8A8A8" />
                      <stop offset="0.5" stopColor="#A8A8A8" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="line-philosophy v2">
              <div className="block-text-philosophy">
                <div className="wrapper-text-philosophy">
                  <div className="text-xs spacing">CUL</div>
                </div>
                <div className="text-xxs spacing">Culture</div>
              </div>
              <div className="line-code w-embed">
                <svg
                  className="philosophy-line-svg"
                  viewBox="0 0 40 266"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path className="philosophy-line" d="M20,0 V265.5" stroke="url(#philosophy-paint-1)" />
                  <defs>
                    <linearGradient
                      id="philosophy-paint-1"
                      x1="20"
                      y1="0"
                      x2="20"
                      y2="265.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#A8A8A8" />
                      <stop offset="0.5" stopColor="#A8A8A8" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="line-philosophy v3">
              <div className="block-text-philosophy">
                <div className="wrapper-text-philosophy">
                  <div className="text-xs spacing">LIV</div>
                </div>
                <div className="text-xxs spacing">Living</div>
              </div>
              <div className="line-code w-embed">
                <svg
                  className="philosophy-line-svg"
                  viewBox="0 0 40 266"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path className="philosophy-line" d="M20,0 V265.5" stroke="url(#philosophy-paint-2)" />
                  <defs>
                    <linearGradient
                      id="philosophy-paint-2"
                      x1="20"
                      y1="0"
                      x2="20"
                      y2="265.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#A8A8A8" />
                      <stop offset="0.5" stopColor="#A8A8A8" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="line-philosophy v4">
              <div className="block-text-philosophy">
                <div className="wrapper-text-philosophy">
                  <div className="text-xs spacing">PEO</div>
                </div>
                <div className="text-xxs spacing">People</div>
              </div>
              <div className="line-code w-embed">
                <svg
                  className="philosophy-line-svg"
                  viewBox="0 0 40 266"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path className="philosophy-line" d="M20,0 V265.5" stroke="url(#philosophy-paint-3)" />
                  <defs>
                    <linearGradient
                      id="philosophy-paint-3"
                      x1="20"
                      y1="0"
                      x2="20"
                      y2="265.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#A8A8A8" />
                      <stop offset="0.5" stopColor="#A8A8A8" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="line-philosophy v5">
              <div className="block-text-philosophy">
                <div className="wrapper-text-philosophy">
                  <div className="text-xs spacing">CRA</div>
                </div>
                <div className="text-xxs spacing">Craft</div>
              </div>
              <div className="line-code w-embed">
                <svg
                  className="philosophy-line-svg"
                  viewBox="0 0 40 266"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path className="philosophy-line" d="M20,0 V265.5" stroke="url(#philosophy-paint-4)" />
                  <defs>
                    <linearGradient
                      id="philosophy-paint-4"
                      x1="20"
                      y1="0"
                      x2="20"
                      y2="265.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#A8A8A8" />
                      <stop offset="0.5" stopColor="#A8A8A8" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="line-philosophy v6">
              <div className="block-text-philosophy">
                <div className="wrapper-text-philosophy">
                  <div className="text-xs spacing">PUR</div>
                </div>
                <div className="text-xxs spacing">Purpose</div>
              </div>
              <div className="line-code w-embed">
                <svg
                  className="philosophy-line-svg"
                  viewBox="0 0 40 266"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path className="philosophy-line" d="M20,0 V265.5" stroke="url(#philosophy-paint-5)" />
                  <defs>
                    <linearGradient
                      id="philosophy-paint-5"
                      x1="20"
                      y1="0"
                      x2="20"
                      y2="265.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#A8A8A8" />
                      <stop offset="0.5" stopColor="#A8A8A8" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="line-philosophy v7">
              <div className="block-text-philosophy">
                <div className="wrapper-text-philosophy">
                  <div className="text-xs spacing">SIM</div>
                </div>
                <div className="text-xxs spacing">Simple</div>
              </div>
              <div className="line-code w-embed">
                <svg
                  className="philosophy-line-svg"
                  viewBox="0 0 40 266"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path className="philosophy-line" d="M20,0 V265.5" stroke="url(#philosophy-paint-6)" />
                  <defs>
                    <linearGradient
                      id="philosophy-paint-6"
                      x1="20"
                      y1="0"
                      x2="20"
                      y2="265.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#A8A8A8" />
                      <stop offset="0.5" stopColor="#A8A8A8" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="line-philosophy v8">
              <div className="block-text-philosophy">
                <div className="wrapper-text-philosophy">
                  <div className="text-xs spacing">BAL</div>
                </div>
                <div className="text-xxs spacing">Balance</div>
              </div>
              <div className="line-code w-embed">
                <svg
                  className="philosophy-line-svg"
                  viewBox="0 0 40 266"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path className="philosophy-line" d="M20,0 V265.5" stroke="url(#philosophy-paint-7)" />
                  <defs>
                    <linearGradient
                      id="philosophy-paint-7"
                      x1="20"
                      y1="0"
                      x2="20"
                      y2="265.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#A8A8A8" />
                      <stop offset="0.5" stopColor="#A8A8A8" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
            <div className="circle-line" />
          </div>
          <div className="title-philosophy v1">
            <div className="text-xxs">03</div>
          </div>
          <div className="title-philosophy v2">
            <div className="text-xxs">VISION</div>
          </div>
        </div>
      </div>
    </section>
  );
}
