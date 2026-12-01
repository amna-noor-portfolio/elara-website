import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { BRAND } from '../data/site';
import Button from './Button';
import SmartImage from './SmartImage';

const heading = 'Objects made slowly, kept for life'.split(' ');
const word = { hidden: { y: '110%', rotate: 5 }, show: { y: 0, rotate: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } } };
const rise = { hidden: { y: 30, opacity: 0, filter: 'blur(6px)' }, show: { y: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 0.8, ease: 'easeOut' } } };
const ARCH = (top) => `inset(${top}% 0% 0% 0% round 999px 999px 24px 24px)`;
const loop = { duration: 14, repeat: Infinity, ease: 'easeInOut' };

export default function Hero() {
  const reduce = useReducedMotion();

  // 1. Scroll parallax: image and text travel at different speeds.
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 120]);
  const textY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : -50]);

  // 2. Pointer parallax: soft springs so the frame leans toward the cursor and the photo shifts the other way (depth).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 12, mass: 0.8 });
  const sy = useSpring(py, { stiffness: 60, damping: 12, mass: 0.8 });
  const frameX = useTransform(sx, [-0.5, 0.5], [-28, 28]);
  const frameY = useTransform(sy, [-0.5, 0.5], [-22, 22]);
  const tiltY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
  const tiltX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const innerX = useTransform(sx, [-0.5, 0.5], [34, -34]);
  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { px.set(0); py.set(0); };

  // 3. Continuous float: clearly visible drift, rotation and scale, mirrored so it loops seamlessly.
  const float = reduce ? {} : { x: [0, 22, 0, -22, 0], y: [0, -26, 0, -14, 0], rotate: [0, 2.2, 0, -2.2, 0], scale: [1, 1.035, 1, 1.035, 1] };
  const drift = reduce ? {} : { x: ['-5%', '5%', '-5%'], y: ['4%', '-4%', '4%'], scale: [1, 1.12, 1] };

  return (
    <section className="hero" id="top" onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.div className="hero-content" style={{ y: textY }} initial="hidden" animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } } }}>
        <h1 className="hero-title" aria-label={heading.join(' ')}>
          {heading.map((w, i) => (
            <span className="word-mask" key={i} aria-hidden="true"><motion.span className="word" variants={word}>{w}</motion.span>{' '}</span>
          ))}
        </h1>
        <motion.p className="hero-text" variants={rise}>{BRAND} is a studio for ceramics, lighting and furniture, shaped by independent makers and designed to grow warmer with every year in your home.</motion.p>
        <motion.div className="hero-actions" variants={rise}>
          <Button text="Explore the collection" color="brass" href="#products" />
          <Button text="Read our story" color="ghost" href="#story" />
        </motion.div>
      </motion.div>

      <div className="hero-visual">
        {/* Entrance: the whole visual springs up and straightens out of a slight tilt. */}
        <motion.div className="hero-enter" initial={{ y: 110, rotate: -7, scale: 0.9, opacity: 0 }} animate={{ y: 0, rotate: 0, scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 55, damping: 13, delay: 0.25 }}>
          <motion.div className="hero-pointer" style={{ x: frameX, y: frameY, rotateX: tiltX, rotateY: tiltY }}>
            <motion.div className="hero-float" animate={float} transition={loop}>
              <motion.div className="hero-frame" initial={{ clipPath: ARCH(100) }} animate={{ clipPath: ARCH(0) }} transition={{ duration: 1.6, delay: 0.3, ease: [0.77, 0, 0.175, 1] }}>
                <motion.div className="hero-parallax" style={{ y: imgY, x: innerX }}>
                  <motion.div className="hero-zoom" initial={{ scale: 1.6 }} animate={{ scale: 1.2 }} transition={{ duration: 2.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                    <motion.div className="hero-drift" animate={drift} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}>
                      <SmartImage src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80" alt="A calm living room with sculptural furniture" />
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div className="hero-badge" initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1, y: reduce ? 0 : [0, -14, 0], rotate: reduce ? 0 : [-2, 2, -2] }}
          transition={{ opacity: { delay: 1.7 }, scale: { delay: 1.7, type: 'spring', stiffness: 200, damping: 14 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' }, rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}>
          <strong>12</strong>
          <span>partner workshops, every piece made by hand</span>
        </motion.div>
      </div>
    </section>
  );
}
