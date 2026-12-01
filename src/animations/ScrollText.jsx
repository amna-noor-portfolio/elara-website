import { createElement, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

function ScrollWord({ children, range, progress }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

// Each word brightens as the reader scrolls through the paragraph.
export default function ScrollText({ text, as = 'h2', className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = text.split(' ');
  return createElement(as, { ref, className, 'aria-label': text },
    words.map((w, i) => (
      <ScrollWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</ScrollWord>
    )));
}
