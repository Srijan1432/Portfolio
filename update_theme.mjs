import fs from 'fs';
import path from 'path';

function walkReplace(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkReplace(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Replace old neon colors with the new theme colors
      content = content.replace(/neon-blue/g, 'primary-teal');
      content = content.replace(/neon-purple/g, 'secondary-cyan');
      content = content.replace(/neon-pink/g, 'accent-gold');

      // Specifically handling buttons for secondary teal / hover gold
      // We will look for standard "download resume" or "contact me" style buttons:
      // Current: "bg-gradient-to-r from-neon-blue to-neon-purple ... text-white ... hover:shadow-neon-blue/20"
      // New: "bg-primary-teal text-[#0A0F14] hover:bg-hover-gold hover:text-[#0A0F14] ... border border-transparent hover:border-accent-gold"
      
      // Let's explicitly fix the Resume download button
      // And the Footer contact button if it has a gradient 
      
      // First, find and replace any instance of 'from-primary-teal to-secondary-cyan' on buttons to solid teal -> gold hover
      // Note: we can just manually check Resume.jsx and Hero.jsx where buttons typically are.
      
      // Replace instances of text-white with text-foreground to use #E6FFFA ? 
      // Actually tailwind's text-white is #fff, which is fine, but we can change it to text-[#E6FFFA] if we want, or rely on body color.
      // E6FFFA is soft white.
      content = content.replace(/text-white/g, 'text-[#E6FFFA]');

      fs.writeFileSync(fullPath, content);
    }
  }
}

walkReplace('./src/components');
walkReplace('./src/app');
console.log('Class replacement complete.');
