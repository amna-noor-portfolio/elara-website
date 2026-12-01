import { motion } from 'motion/react';
import SmartImage from './SmartImage';
import Button from './Button';

const WIPES = ['inset(100% 0 0 0)', 'inset(0 0 100% 0)', 'inset(0 100% 0 0)']; // each column reveals from a different edge
const OPEN = 'inset(0 0 0 0)';
const REST = '0 20px 30px -24px rgba(14, 47, 53, 0.4)';
const LIFT = '0 44px 50px -28px rgba(14, 47, 53, 0.6)';
const ease = [0.77, 0, 0.175, 1];

export default function ProductCard({ name, category, price, image, blurb, index }) {
  const d = (index % 3) * 0.12;
  return (
    <motion.article className="product" initial="hidden" whileInView="show" whileHover="hover" viewport={{ once: true, margin: '-60px' }}>
      <motion.div className="product-media"
        variants={{
          hidden: { clipPath: WIPES[index % 3], y: 0, boxShadow: REST },
          show: { clipPath: OPEN, y: 0, boxShadow: REST, transition: { duration: 1.1, delay: d, ease } },
          hover: { clipPath: OPEN, y: -10, boxShadow: LIFT, transition: { type: 'spring', stiffness: 220, damping: 20 } },
        }}>
        <motion.div className="fill"
          variants={{ hidden: { scale: 1.3 }, show: { scale: 1, transition: { duration: 1.5, delay: d, ease: [0.22, 1, 0.36, 1] } }, hover: { scale: 1.07, transition: { duration: 0.8 } } }}>
          {/* Blurred copy fills the frame; the sharp copy sits on top, uncropped. */}
          <SmartImage className="product-backdrop" src={image} alt="" />
          <SmartImage className="product-photo" src={image} alt={`${name}, ${category.toLowerCase()}`} />
        </motion.div>
        <motion.div className="product-panel"
          variants={{ hidden: { y: '101%' }, show: { y: '101%' }, hover: { y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}>
          <p>{blurb}</p>
          <Button text="Add to bag" color="sand" />
        </motion.div>
      </motion.div>
      <motion.div className="product-info"
        variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: { duration: 0.8, delay: d + 0.5 } }, hover: { opacity: 1, x: 0 } }}>
        <div><h3>{name}</h3><span className="product-cat">{category}</span></div>
        <span className="product-price">${price.toLocaleString()}</span>
      </motion.div>
    </motion.article>
  );
}
