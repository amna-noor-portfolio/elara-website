// Run with: npm run check   — lists any required source file that is missing.
import { existsSync } from 'node:fs';

const required = [
  'index.html', 'vite.config.js', 'public/favicon.svg',
  'src/main.jsx', 'src/App.jsx', 'src/index.css',
  'src/animations/presets.js', 'src/animations/SplitText.jsx', 'src/animations/ScrollText.jsx',
  'src/assets/studio-still-life.svg',
  'src/data/site.js', 'src/data/navigation.js', 'src/data/products.js', 'src/data/profiles.js',
  'src/components/Button.jsx', 'src/components/Footer.jsx', 'src/components/Hero.jsx', 'src/components/Navbar.jsx',
  'src/components/ProductCard.jsx', 'src/components/ProfileCard.jsx', 'src/components/SmartImage.jsx', 'src/components/Studio.jsx',
];
const missing = required.filter((f) => !existsSync(f));
if (missing.length) {
  console.error('Missing files:\n - ' + missing.join('\n - '));
  process.exit(1);
}
console.log('All ' + required.length + ' required files are present.');
