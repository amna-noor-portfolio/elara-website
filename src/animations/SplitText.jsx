import { motion } from 'motion/react';
import { EASE_OUT, staggerParent } from './presets';

const splitWord = { hidden: { y: '110%', rotate: 5 }, show: { y: 0, rotate: 0, transition: { duration: 0.9, ease: EASE_OUT } } };

// Word-by-word masked reveal, triggered when the heading scrolls into view.
export default function SplitText({ text, as = 'h2', className = '', delay = 0 }) {
  const Tag = motion[as];
  return (
    <Tag className={className} aria-label={text} variants={staggerParent(0.07, delay)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }}>
      {text.split(' ').map((w, i) => (
        <span className="word-mask" key={i} aria-hidden="true"><motion.span className="word" variants={splitWord}>{w}</motion.span>{' '}</span>
      ))}
    </Tag>
  );
}
