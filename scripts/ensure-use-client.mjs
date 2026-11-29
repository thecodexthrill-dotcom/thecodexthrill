import fs from 'fs';
import path from 'path';

const dirs = [
  'src/context',
  'src/components/layout',
  'src/components/pages',
  'src/components/auth',
  'src/components/common'
];

for (const dir of dirs) {
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir);
  for (const f of files) {
    if (f.endsWith('.tsx') || f.endsWith('.ts')) {
      const full = path.join(dir, f);
      let content = fs.readFileSync(full, 'utf-8');
      if (!content.trim().startsWith('"use client"') && !content.trim().startsWith("'use client'")) {
        content = '"use client";\n\n' + content;
        fs.writeFileSync(full, content);
        console.log('Added "use client" to', full);
      }
    }
  }
}
