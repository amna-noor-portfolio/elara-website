import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import ScrollText from '../animations/ScrollText';
import SmartImage from './SmartImage';
import studioImage from '../assets/studio-still-life.svg';

const facts = [
  { value: '2019', label: 'founded by two friends' },
  { value: '12', label: 'partner workshops' },
  { value: '100%', label: 'repairable pieces' },
];
const wipe = [0.77, 0, 0.175, 1];

export default function Studio() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const noteY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const view = { once: true, margin: '-100px' };

  return (
    <section className="section studio" id="about" ref={ref}>
      <div className="studio-visual">
        <motion.div className="studio-frame" initial={{ clipPath: 'inset(0 0 0 100%)' }} whileInView={{ clipPath: 'inset(0 0 0 0%)' }} viewport={view} transition={{ duration: 1.4, ease: wipe }}>
          <motion.div className="studio-parallax" style={{ y: imgY }}>
            <motion.div className="fill" initial={{ scale: 1.35, filter: 'blur(14px)' }} whileInView={{ scale: 1, filter: 'blur(0px)' }} viewport={view} transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}>
              <SmartImage src={studioImage} alt="Handmade ceramic vases and a bowl in an arched niche" />
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div className="studio-note" style={{ y: noteY }} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={view} transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.9 }}>
          Thrown, turned and finished by hand in small batches.
        </motion.div>
      </div>

      <div className="studio-text">
        <ScrollText as="h2" text="We believe a home is built from a few objects you never want to replace." />
        <motion.p initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          Since 2019 we have worked with independent potters, joiners and metalworkers to make pieces that are quietly beautiful and honestly priced. Nothing is mass produced, and everything is repairable.
        </motion.p>
        <motion.ul className="studio-facts" initial="hidden" whileInView="show" viewport={view} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } } }}>
          {facts.map((f) => (
            <motion.li key={f.label} variants={{ hidden: { opacity: 0, y: 30, rotateX: -50 }, show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}>
              <strong>{f.value}</strong><span>{f.label}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
