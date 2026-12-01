import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND } from '../data/site';
import { navLinks } from '../data/navigation';
import Button from './Button';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header className="navbar" initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <div className="navbar-inner">
        <a href="#top" className="logo" aria-label={`${BRAND} home`}>{BRAND}</a>
        <nav className="nav-desktop" aria-label="Main">
          {navLinks.map((l) => (
            <motion.a key={l.label} href={l.href} className="nav-link" initial="rest" whileHover="hover" whileFocus="hover" animate="rest">
              {l.label}
              <motion.span className="nav-underline" variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }} transition={{ duration: 0.35, ease: 'easeOut' }} />
            </motion.a>
          ))}
        </nav>
        <div className="nav-cta"><Button text="Shop now" color="brass" href="#products" /></div>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className={open ? 'bar open' : 'bar'} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="nav-mobile" aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
            {navLinks.map((l, i) => (
              <motion.a key={l.label} href={l.href} onClick={() => setOpen(false)} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.08 * i }}>{l.label}</motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
