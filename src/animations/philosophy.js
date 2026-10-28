import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Philosophy section: the SVG lines bend with scroll direction and the text blocks rotate.
 * Same behaviour as the original page script, scoped to one section root.
 */
export function mountPhilosophy(root) {
  const paths = root.querySelectorAll('.philosophy-line');
  const blocks = root.querySelectorAll('.block-line-philosophy');
  const wrapper = root.querySelector('.wrapper-philosophy');
  if (!paths.length && !blocks.length) return () => {};

  const bendAmount = 35;
  let lastDirection = 0;
  let debounce;

  const straightD = 'M20,0 Q20,132.75 20,265.5';
  const rightD = `M20,0 Q${20 + bendAmount},132.75 20,265.5`;
  const leftD = `M20,0 Q${20 - bendAmount},132.75 20,265.5`;

  const rotationSpeed = 70;
  const rotationRange = 1420;
  // Closer to 1 means the rotation takes longer to stop.
  const friction = 0.96;

  let rotationVelocity = 0;
  let scrollDirection = 0;

  blocks.forEach((element) => {
    element._baseAngle = parseFloat(element.getAttribute('data-angle')) || 0;
    element._currentAngle = element._baseAngle;
    gsap.set(element, {
      rotation: element._baseAngle,
      transformOrigin: '50% 100%',
    });
  });

  const context = gsap.context(() => {});

  function resetLine() {
    if (!paths.length) return;
    gsap.to(paths, {
      duration: 0.6,
      overwrite: 'auto',
      attr: { d: straightD },
      ease: 'power2.inOut',
    });
    lastDirection = 0;
  }

  context.add(() => {
    ScrollTrigger.create({
      trigger: wrapper,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        scrollDirection = self.direction;
        rotationVelocity = scrollDirection * rotationSpeed;

        if (paths.length && self.direction !== lastDirection) {
          lastDirection = self.direction;
          gsap.to(paths, {
            duration: 0.5,
            overwrite: 'auto',
            attr: { d: self.direction === 1 ? rightD : leftD },
            ease: 'power2.out',
          });
        }

        clearTimeout(debounce);
        debounce = setTimeout(() => {
          resetLine();
          scrollDirection = 0;
        }, 120);
      },
    });
  });

  const rotate = () => {
    if (!blocks.length) return;
    const dt = gsap.ticker.deltaRatio(60) / 60;

    blocks.forEach((element) => {
      let offset = element._currentAngle - element._baseAngle;
      offset += rotationVelocity * dt;
      offset = gsap.utils.clamp(-rotationRange, rotationRange, offset);
      element._currentAngle = element._baseAngle + offset;
      gsap.set(element, { rotation: element._currentAngle });
    });

    rotationVelocity *= Math.pow(friction, dt * 60);
    if (Math.abs(rotationVelocity) < 0.05) rotationVelocity = 0;
  };
  gsap.ticker.add(rotate);

  return () => {
    gsap.ticker.remove(rotate);
    clearTimeout(debounce);
    context.revert();
  };
}
