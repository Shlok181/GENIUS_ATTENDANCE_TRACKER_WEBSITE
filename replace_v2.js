import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace text-slate-500 with text-black dark:text-slate-400 (or similar)
  content = content.replace(/text-slate-500/g, 'text-black dark:text-slate-400');
  content = content.replace(/text-slate-400/g, 'text-black dark:text-slate-400');
  content = content.replace(/text-slate-600/g, 'text-black dark:text-slate-500');
  content = content.replace(/text-slate-900/g, 'text-black dark:text-white');
  content = content.replace(/text-slate-700/g, 'text-black dark:text-slate-300');
  
  // Header gradient fix
  content = content.replace(/text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-white/g, 'text-black dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-white dark:via-indigo-200 dark:to-white');

  fs.writeFileSync(filePath, content);
}

processFile(path.join(__dirname, 'src/components/AttendanceCalculator.tsx'));
processFile(path.join(__dirname, 'src/components/LoginPage.tsx'));
processFile(path.join(__dirname, 'src/App.tsx'));
processFile(path.join(__dirname, 'src/components/ThemeSettings.tsx'));
processFile(path.join(__dirname, 'src/components/ui/liquid-glass-button.tsx'));

console.log('Done');
