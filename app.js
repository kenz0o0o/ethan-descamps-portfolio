const landingImage = document.querySelector('#landing-image');
if (landingImage && window.SITE?.landingImage) landingImage.src = window.SITE.landingImage;

const entries = Object.entries(window.PROJECTS);
const number = n => String(n).padStart(2, '0');
const route = slug => 'projects/?project=' + encodeURIComponent(slug);
const count = document.querySelector('#project-count');
if (count) count.textContent = number(entries.length);

document.querySelector('#project-index-list').innerHTML = entries.map(([slug, project], index) => `
  <li><a href="${route(slug)}"><span>${number(index + 1)}</span><strong>${project.title}</strong><i aria-hidden="true">↗</i></a></li>
`).join('');

function cover(project) {
  if (!project.hero) return `<div class="media-placeholder"><span>${project.visualLabel || 'PROJECT MEDIA TO ADD'}</span></div>`;
  const src = (project.cardImage || project.hero).replace(/^\.\.\//, '');
  const main = `<img class="${project.imageFit || ''}" src="${src}" alt="${project.imageAlt || project.title}" loading="lazy">`;
  if (!project.cardDetails?.length) return main;
  const folder = src.slice(0, src.lastIndexOf('/') + 1);
  const details = project.cardDetails.map(name => `<img src="${folder}${name}.webp" alt="" loading="lazy">`).join('');
  return `<div class="study-cover">${main}${details}</div>`;
}

document.querySelector('#project-grid').innerHTML = entries.map(([slug, project], index) => `
  <a class="project-card ${index === 0 ? 'featured' : ''} reveal" href="${route(slug)}">
    <div class="card-image ${project.imageFit === 'contain' ? 'contain' : ''}">
      ${cover(project)}
      <span class="index">${number(index + 1)}</span>
    </div>
    <div class="card-copy">
      <p class="tags">${project.tag}</p>
      <h3>${project.title}</h3>
      <p>${project.short}</p>
      ${project.awards ? `<ul class="card-awards">${project.awards.map(name => `<li>${name}</li>`).join('')}</ul>` : ''}
      <span class="link">View Project</span>
    </div>
  </a>
`).join('');

const observer = new IntersectionObserver(changes => {
  for (const entry of changes) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }
}, {threshold: .08});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
