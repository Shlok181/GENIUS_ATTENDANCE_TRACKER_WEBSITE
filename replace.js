import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, 'src/components/AttendanceCalculator.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Replace bg-slate-900/60 with bg-white/80 dark:bg-slate-900/60
content = content.replace(/bg-slate-900\/60/g, 'bg-white/80 dark:bg-slate-900/60');

// Replace text-white with text-slate-900 dark:text-white
// Be careful with text-white in specific places, maybe just replace specific ones
content = content.replace(/text-white/g, 'text-slate-900 dark:text-white');

// Replace text-slate-400 with text-slate-500 dark:text-slate-400
content = content.replace(/text-slate-400/g, 'text-slate-500 dark:text-slate-400');

// Replace bg-slate-800\/50 with bg-slate-100/80 dark:bg-slate-800/50
content = content.replace(/bg-slate-800\/50/g, 'bg-slate-100/80 dark:bg-slate-800/50');

// Replace border-white/10 with border-slate-200 dark:border-white/10
content = content.replace(/border-white\/10/g, 'border-slate-200 dark:border-white/10');

// Replace border-white/5 with border-slate-200 dark:border-white/5
content = content.replace(/border-white\/5/g, 'border-slate-200 dark:border-white/5');

// Replace bg-slate-800 with bg-slate-200 dark:bg-slate-800
content = content.replace(/bg-slate-800/g, 'bg-slate-200 dark:bg-slate-800');

// Replace text-slate-300 with text-slate-700 dark:text-slate-300
content = content.replace(/text-slate-300/g, 'text-slate-700 dark:text-slate-300');

fs.writeFileSync(filePath, content);
console.log('Done');
