import { motion, useMotionValue, useSpring } from 'motion/react';

// color: 'brass' | 'ink' | 'sand' | 'ghost'. Magnetic spring hover follows the cursor.
export default function Button({ text, color = 'brass', href, onClick, type = 'button' }) {
  const Tag = href ? motion.a : motion.button;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 300, damping: 18 });
  const y = useSpring(my, { stiffness: 300, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) * 0.25);
    my.set((e.clientY - r.top - r.height / 2) * 0.4);
  };
  const onLeave = () => { mx.set(0); my.set(0); };
  return (
    <Tag className={`btn btn-${color}`} href={href} onClick={onClick} type={href ? undefined : type}
      style={{ x, y }} onMouseMove={onMove} onMouseLeave={onLeave}
      whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.93 }} transition={{ type: 'spring', stiffness: 400, damping: 18 }}>
      <span>{text}</span>
    </Tag>
  );
}
