const fs = require('fs');

const originalCss = fs.readFileSync('/Users/tkdxz/Documents/myproject/cafe-randomizer/cafe-randomizer-react/src/index.css', 'utf-8');
const toastCssText = fs.readFileSync('/Users/tkdxz/Documents/myproject/cafe-randomizer/cafe-randomizer-react/src/toast.css', 'utf-8');

const variablesMatch = originalCss.match(/(:root {[\s\S]*?})\s*\/\* ===== THEME VARIABLES ===== \*\/\s*(:root {[\s\S]*?})\s*(\[data-theme="dark"\] {[\s\S]*?})\s*\/\* Dark mode specific adjustments \*\//);

let varsBlock = originalCss.slice(0, originalCss.indexOf('/* ===== RESET & BASE STYLES ===== */'));

const toastMatch = toastCssText.match(/(\/\* ===== TOAST NOTIFICATIONS ===== \*\/[\s\S]*?)\/\* ===== ACCESSIBILITY STYLES ===== \*\//);
const toastBlock = toastMatch ? toastMatch[1] : '';

const newCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

${varsBlock.replace(/@tailwind.*\n/g, '').trim()}

@layer base {
  html {
    scroll-behavior: smooth;
  }
  body {
    background-color: var(--bg-primary);
    color: var(--text-primary);
    transition: background-color 0.15s ease, color 0.15s ease;
  }
}

${toastBlock.trim()}
`;

fs.writeFileSync('/Users/tkdxz/Documents/myproject/cafe-randomizer/cafe-randomizer-react/src/index.css', newCss);
console.log('Successfully wrote new index.css');
