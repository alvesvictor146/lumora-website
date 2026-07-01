import fs from 'fs';
import path from 'path';

const rootDir = 'C:\\Users\\user0636\\.gemini\\antigravity-ide\\scratch\\lumora-website';
const srcDir = 'C:\\Users\\user0636\\.gemini\\antigravity-ide\\brain\\d07e986f-ab09-4ff6-a55c-bf14d824a337';
const destDir = path.join(rootDir, 'public');

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

const filesToCopy = [
  { src: 'data_nodes_bg_1782910433691.png', dest: 'bg_hero.png' },
  { src: 'media__1782909563769.png', dest: 'logo.png' },
  { src: 'data_pipeline_abstract_1782910443792.png', dest: 'bg_servicos.png' },
  { src: 'data_abstract_grid_1782910489975.png', dest: 'bg_grid.png' }
];

filesToCopy.forEach(f => {
  const srcPath = path.join(srcDir, f.src);
  if(fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, path.join(destDir, f.dest));
    console.log(`Copiado: ${f.dest}`);
  }
});

// Move video
const files = fs.readdirSync(rootDir);
const videoFile = files.find(f => f.endsWith('.mp4'));
if (videoFile) {
  fs.copyFileSync(path.join(rootDir, videoFile), path.join(destDir, 'video.mp4'));
  console.log('Video copiado para public/video.mp4');
} else {
  console.log('Nenhum video encontrado.');
}
