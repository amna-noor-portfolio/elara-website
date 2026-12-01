import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import SmartImage from './SmartImage';

export default function ProfileCard({ name, role, bio, image, color, index }) {
  const reduce = useReducedMotion();
  const d = index * 0.2;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 150, damping: 15 });
  const sy = useSpring(my, { stiffness: 150, damping: 15 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [9, -9]);

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };
  const open = 'inset(0 0 0% 0)';

  return (
    <motion.article className={`profile profile-${color}`} style={{ perspective: 900 }} initial="hidden" whileInView="show" whileHover="hover"
      viewport={{ once: true, margin: '-80px' }} onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.div className="profile-inner" style={{ rotateX, rotateY }}>
        <motion.div className="profile-photo"
          variants={{ hidden: { clipPath: 'inset(0 0 100% 0)' }, show: { clipPath: open, transition: { duration: 1.1, delay: d, ease: [0.77, 0, 0.175, 1] } }, hover: { clipPath: open } }}>
          <motion.div className="fill"
            variants={{ hidden: { scale: 1.4, filter: 'grayscale(1)' }, show: { scale: 1, filter: 'grayscale(0.6)', transition: { duration: 1.5, delay: d } }, hover: { scale: 1.1, filter: 'grayscale(0)', transition: { duration: 0.6 } } }}>
            <SmartImage src={image} alt={`Portrait of ${name}`} />
          </motion.div>
        </motion.div>
        <motion.div className="profile-body"
          variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: d + 0.6 } }, hover: { opacity: 1, y: 0 } }}>
          <h3>{name}</h3>
          <p className="profile-role">{role}</p>
          <p>{bio}</p>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}
