import { useState } from 'react';
import { motion } from 'motion/react';
import { BRAND } from '../data/site';
import { footerColumns, socials } from '../data/navigation';
import SplitText from '../animations/SplitText';
import { EASE_OUT, staggerParent } from '../animations/presets';
import Button from './Button';

const parent = staggerParent(0.12);
const child = { hidden: { opacity: 0, y: 40, rotateX: -40 }, show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.8, ease: EASE_OUT } } };
const blurIn = { hidden: { opacity: 0, y: 24, filter: 'blur(8px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE_OUT } } };
const view = { once: true, margin: '-60px' };

export default function Footer() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) setJoined(true);
  };

  return (
    <footer className="footer">
      <div className="footer-cta">
        <div className="cta-copy">
          <SplitText as="h2" className="cta-title" text="Bring something lasting home" />
          <motion.p variants={blurIn} initial="hidden" whileInView="show" viewport={view} transition={{ delay: 0.5 }}>
            Join the studio list for early access to new collections and a 10% welcome offer.
          </motion.p>
        </div>
        <motion.div className="cta-action" variants={staggerParent(0.15, 0.6)} initial="hidden" whileInView="show" viewport={view}>
          <motion.div variants={blurIn} style={{ width: '100%' }}>
            {joined ? (
              <p className="cta-thanks" role="status">Thank you, you are on the list.</p>
            ) : (
              <form className="cta-form" onSubmit={onSubmit}>
                <label className="sr-only" htmlFor="cta-email">Email address</label>
                <input id="cta-email" type="email" required placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
                <Button text="Join the list" color="brass" type="submit" />
              </form>
            )}
          </motion.div>
          <motion.div variants={blurIn}><Button text="Browse the collection" color="ghost" href="#products" /></motion.div>
        </motion.div>
        <motion.span className="cta-rule" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={view} transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.3 }} />
      </div>

      <motion.div className="footer-grid" variants={parent} initial="hidden" whileInView="show" viewport={view}>
        <motion.div variants={child} className="footer-brand">
          <a href="#top" className="footer-logo" aria-label={`${BRAND} home`}>{BRAND}</a>
          <p className="footer-lead">Considered objects for the home, made by hand and delivered with care.</p>
        </motion.div>
        {footerColumns.map((c) => (
          <motion.nav variants={child} key={c.title} aria-label={c.title}>
            <h4>{c.title}</h4>
            <ul>{c.links.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul>
          </motion.nav>
        ))}
      </motion.div>
      <motion.div className="footer-bottom" variants={parent} initial="hidden" whileInView="show" viewport={{ once: true }}>
        <motion.p variants={child}>© 2026 {BRAND} Studio. All rights reserved.</motion.p>
        <motion.ul variants={child} className="socials">
          {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}
        </motion.ul>
      </motion.div>
    </footer>
  );
}
