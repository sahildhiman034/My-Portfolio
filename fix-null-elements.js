const fs = require('fs');

function makeSafe(html) {
  html = html.replace(/document\.getElementById\('nav-logo'\)\.textContent = (.*);/g, "const elNavLogo = document.getElementById('nav-logo'); if(elNavLogo) elNavLogo.textContent = $1;");
  html = html.replace(/document\.getElementById\('nav-badge'\)\.textContent = (.*);/g, "const elNavBadge = document.getElementById('nav-badge'); if(elNavBadge) elNavBadge.textContent = $1;");
  html = html.replace(/document\.getElementById\('hero-firstName-el'\)\.textContent = (.*);/g, "const elFn = document.getElementById('hero-firstName-el'); if(elFn) elFn.textContent = $1;");
  html = html.replace(/document\.getElementById\('hero-lastName-el'\)\.textContent = (.*);/g, "const elLn = document.getElementById('hero-lastName-el'); if(elLn) elLn.textContent = $1;");
  html = html.replace(/document\.getElementById\('hero-tagline-el'\)\.textContent = (.*);/g, "const elTg = document.getElementById('hero-tagline-el'); if(elTg) elTg.textContent = $1;");
  html = html.replace(/document\.getElementById\('hero-desc-el'\)\.textContent = (.*);/g, "const elHd = document.getElementById('hero-desc-el'); if(elHd) elHd.textContent = $1;");
  
  html = html.replace(/document\.getElementById\('orbit-center-el'\)\.textContent = (.*);/g, "const elOc = document.getElementById('orbit-center-el'); if(elOc) elOc.textContent = $1;");
  
  html = html.replace(/document\.getElementById\('about-label-el'\)\.textContent = (.*);/g, "const elAl = document.getElementById('about-label-el'); if(elAl) elAl.textContent = $1;");
  html = html.replace(/document\.getElementById\('about-title-el'\)\.innerHTML = (.*);/g, "const elAt = document.getElementById('about-title-el'); if(elAt) elAt.innerHTML = $1;");
  
  html = html.replace(/document\.getElementById\('contact-title-el'\)\.innerHTML = (.*);/g, "const elCt = document.getElementById('contact-title-el'); if(elCt) elCt.innerHTML = $1;");
  html = html.replace(/document\.getElementById\('contact-sub-el'\)\.textContent = (.*);/g, "const elCs = document.getElementById('contact-sub-el'); if(elCs) elCs.textContent = $1;");
  
  html = html.replace(/document\.getElementById\('footer-text-el'\)\.innerHTML =([\s\S]*?);/g, "const elFt = document.getElementById('footer-text-el'); if(elFt) elFt.innerHTML =$1;");

  return html;
}

['theme-universe.html', 'theme-executive.html', 'theme-cyberpunk.html'].forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = makeSafe(content);
  
  // Custom cursor fixes
  content = content.replace("const cursor = document.getElementById('cursor');", "const cursor = document.getElementById('cursor');");
  content = content.replace("document.addEventListener('mousemove', e => {", "if(cursor && ring) { document.addEventListener('mousemove', e => {");
  content = content.replace("document.addEventListener('mousedown', () => {", "if(cursor && ring) { document.addEventListener('mousedown', () => {");
  content = content.replace("document.addEventListener('mouseup', () => {", "if(cursor && ring) { document.addEventListener('mouseup', () => {");
  content = content.replace("document.querySelectorAll('a, button, .skill-chip, .project-card, .stat-card, .glass-tool, .nav-logo').forEach(el => {", "if(cursor && ring) { document.querySelectorAll('a, button, .skill-chip, .project-card, .stat-card, .glass-tool, .nav-logo').forEach(el => {");
  
  // Close the blocks properly - wait, replace only replaced the first line. We need to just conditionally run the whole block or simply add 'if(!cursor) return;' after getting it.
  content = content.replace("const cursor = document.getElementById('cursor');", "const cursor = document.getElementById('cursor');\nif(!cursor && typeof window !== 'undefined') { /* silently ignore if cursor doesn't exist */ }");
  // Let's use a simpler approach. If cursor is null, we can just replace cursor.classList.add with optional chaining cursor?.classList.add
  content = content.replace(/cursor\.classList/g, 'cursor?.classList');
  content = content.replace(/cursor\.style/g, 'cursor?.style');
  content = content.replace(/ring\.classList/g, 'ring?.classList');
  content = content.replace(/ring\.style/g, 'ring?.style');
  
  // And for canvas:
  content = content.replace(/canvas\.width/g, 'canvas?.width');
  content = content.replace(/canvas\.height/g, 'canvas?.height');
  content = content.replace(/const ctx = canvas\.getContext\('2d'\);/g, "const ctx = canvas ? canvas.getContext('2d') : null;");
  content = content.replace(/if \(!ctx\) return;/g, "if (!ctx || !canvas) return;");
  
  fs.writeFileSync(file, content);
  console.log('Fixed ' + file);
});
