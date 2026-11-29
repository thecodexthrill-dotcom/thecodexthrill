import fs from 'fs';
import path from 'path';

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Replace relative imports to top-level src folders with @/
  content = content.replace(/from\s+['"]\.\.\/context\/CompanyContext['"]/g, "from '@/context/CompanyContext'");
  content = content.replace(/from\s+['"]\.\.\/\.\.\/context\/CompanyContext['"]/g, "from '@/context/CompanyContext'");
  content = content.replace(/from\s+['"]\.\.\/types\/company['"]/g, "from '@/types/company'");
  content = content.replace(/from\s+['"]\.\.\/\.\.\/types\/company['"]/g, "from '@/types/company'");
  content = content.replace(/from\s+['"]\.\.\/services\//g, "from '@/services/");
  content = content.replace(/from\s+['"]\.\.\/\.\.\/services\//g, "from '@/services/");
  content = content.replace(/from\s+['"]\.\.\/data\//g, "from '@/data/");
  content = content.replace(/from\s+['"]\.\.\/\.\.\/data\//g, "from '@/data/");
  content = content.replace(/from\s+['"]\.\.\/components\//g, "from '@/components/");
  content = content.replace(/from\s+['"]\.\.\/\.\.\/components\//g, "from '@/components/");

  fs.writeFileSync(filePath, content);
}

const dirsToScan = [
  'src/components/pages',
  'src/components/layout',
  'src/components/auth',
  'src/components/common',
  'src/context',
  'src/services'
];

for (const dir of dirsToScan) {
  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      if (file.endsWith('.ts') || file.endsWith('.tsx')) {
        fixFile(path.join(dir, file));
      }
    }
  }
}

console.log('Fixed imports across copied files.');
