import { useRef } from 'react';
import { MotionConfig, motion, useScroll, useSpring, useTransform } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Studio from './components/Studio';
import SplitText from './animations/SplitText';
import ProfileCard from './components/ProfileCard';
import ProductCard from './components/ProductCard';
import Button from './components/Button';
import Footer from './components/Footer';
import SmartImage from './components/SmartImage';
import profiles from './data/profiles';
import products from './data/products';

const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } };

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const storyRef = useRef(null);
  const { scrollYProgress: storyP } = useScroll({ target: storyRef, offset: ['start end', 'end start'] });
  const storyY = useTransform(storyP, [0, 1], ['-9%', '9%']);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: progress }} />
      <div className="announce">Free carbon-neutral delivery on orders over $200</div>
      <Navbar />
      <main>
        <Hero />

        <Studio />

        <div className="band band-sand">
          <section className="section team" id="team">
            <div className="section-head">
              <SplitText as="h2" className="section-title" text="Meet our team" />
              <motion.p {...fade}>Three people who choose, test and approve every piece before it carries our name.</motion.p>
            </div>
            <div className="grid grid-3">
              {profiles.map((p, i) => <ProfileCard key={p.id} {...p} index={i} />)}
            </div>
          </section>
        </div>

        <section className="section products" id="products">
          <div className="section-head">
            <SplitText as="h2" className="section-title" text="Featured products" />
            <motion.p {...fade}>Six pieces from this season, each shown whole so you can see exactly what you are bringing home.</motion.p>
          </div>
          <div className="grid grid-products">
            {products.map((p, i) => <ProductCard key={p.id} {...p} index={i} />)}
          </div>
        </section>

        <section className="section button-showcase" id="buttons">
          <div className="button-showcase-copy">
            <span className="eyebrow">INTERACTIVE COMPONENTS</span>
            <SplitText as="h2" className="section-title" text="Buttons, made with purpose." />
            <p>One reusable Button component, styled through props. Choose an action and explore the ELARA collection.</p>
          </div>
          <div className="button-showcase-actions" aria-label="Button component variants">
            <Button text="Explore products" color="brass" href="#products" />
            <Button text="Meet our team" color="ink" href="#team" />
            <Button text="Our story" color="sand" href="#story" />
            <Button text="About the studio" color="ghost" href="#about" />
          </div>
        </section>

        <section className="story" id="story" ref={storyRef}>
          <motion.div className="story-media" initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.77, 0, 0.175, 1] }}>
            <motion.div className="story-parallax" style={{ y: storyY }}>
              <SmartImage src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1400&q=80" alt="A potter shaping a ceramic vase in the studio" />
            </motion.div>
          </motion.div>
          <div className="story-text">
            <SplitText as="h2" text="Every piece begins in a small workshop" />
            <motion.p {...fade}>Our first vase was thrown in a garage by two friends who could not find anything they wanted to live with. Today the same patience guides every collection: slow drying, honest glazes, and finishes that age well.</motion.p>
            <motion.p {...fade} transition={{ ...fade.transition, delay: 0.12 }}>We publish who made each piece, where, and how long it took, because you should know the hands behind what you bring home.</motion.p>
            <motion.div {...fade} transition={{ ...fade.transition, delay: 0.24 }}><Button text="Meet the makers" color="ink" href="#team" /></motion.div>
          </div>
        </section>

      </main>
      <Footer />
    </MotionConfig>
  );
}
