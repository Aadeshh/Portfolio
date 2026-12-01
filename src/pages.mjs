import { experience, links, projects } from './content.mjs';

const resume = 'resume/Aadesh_Thoppae.pdf';
const emailLink = `<a href="mailto:${links.email}">${links.email}</a>`;
const profileLinks = `<nav aria-label="Profiles"><a href="${links.github}">GitHub</a><a href="${links.linkedin}">LinkedIn</a></nav>`;

function page({ title, description, root, main, className = '' }) {
  const home = `${root}index.html`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${description}">
  <meta name="theme-color" content="${root ? '#f8f6f0' : '#e5f0f6'}">
  <title>${title}</title>
  <link rel="stylesheet" href="${root}assets/site.css">
</head>
<body class="${className}">
  <a class="skip" href="#main">Skip to content</a>
  <header class="shell masthead">
    <a class="monogram" href="${home}" aria-label="Aadesh Thoppae, home">AT<span aria-hidden="true">.</span></a>
    <nav aria-label="Main navigation">
      <a href="${root ? home : ''}#about">About</a>
      <a href="${root ? home : ''}#experience">Experience</a>
      <a href="${root ? home : ''}#contact">Contact</a>
      <a href="${root}${resume}">Résumé</a>
    </nav>
  </header>
  ${main}
  ${root ? `<footer class="shell footer">
    <div><p>Get in touch</p>${emailLink}</div>
    ${profileLinks}
  </footer>` : ''}
</body>
</html>`;
}

function diagram({ caption, source, options, sequence }, id) {
  const items = options.map(option => `<li>${option}</li>`).join('');
  return `<figure class="diagram" aria-labelledby="${id}-caption">
    <div class="diagram-grid${sequence ? ' sequence' : ''}">
      <div class="diagram-source"><span class="document-icon" aria-hidden="true"></span>${source}</div>
      <ol class="diagram-options">${items}</ol>
    </div>
    <figcaption id="${id}-caption">${caption}</figcaption>
  </figure>`;
}

function experienceEntry({ company, role, dates, highlights, stack }) {
  return `<li class="timeline-entry">
    <p class="timeline-dates">${dates}</p>
    <div class="timeline-body">
      <h3>${company}</h3>
      <p class="timeline-role">${role}</p>
      <ul class="timeline-highlights">${highlights.map(highlight => `<li>${highlight}</li>`).join('')}</ul>
      <p class="timeline-stack"><strong>Tools</strong> ${stack.join(' · ')}</p>
    </div>
  </li>`;
}

export function homePage() {
  return page({
    title: 'Aadesh Thoppae · Applied AI and software engineering',
    description: 'Aadesh Thoppae builds applied AI and software in the Bay Area. Explore his experience and get in touch.',
    root: '',
    className: 'homepage',
    main: `<main id="main">
      <section class="shell hero" aria-labelledby="name">
        <div class="hero-copy">
          <h1 id="name">Aadesh<br>Thoppae<span>.</span></h1>
          <p class="intro">I build AI tools for people making complicated decisions.</p>
          <p class="hero-detail">Bay Area <span aria-hidden="true"> / </span> MSCS at the University of San Francisco</p>
        </div>
        <figure class="portrait">
          <img src="assets/portrait.webp" srcset="assets/portrait-small.webp 440w, assets/portrait.webp 880w"
            sizes="(max-width: 680px) calc(100vw - 40px), (max-width: 950px) 42vw, 460px"
            width="880" height="920" alt="Aadesh smiling outdoors at his UC Davis graduation" fetchpriority="high">
        </figure>
      </section>

      <section class="shell about" id="about" aria-labelledby="about-title">
        <div>
          <h2 class="section-title" id="about-title">A little more about me</h2>
          <p>I grew up in the Bay Area, studied computer science at UC Davis, and am now doing my master’s in computer science with an AI concentration at the University of San Francisco.</p>
          <p>My favorite part of a project is sitting down with the people who’ll use it and figuring out which problem is worth solving. I like getting a prototype in front of them early enough that their feedback can change what I build.</p>
          <p>Outside of work, I play pickup basketball. I spent eight years training in martial arts and earned a second-degree black belt.</p>
        </div>
        <div class="about-aside">
          <h3>What I work with</h3>
          <dl>
            <div><dt>AI and evaluation</dt><dd>PyTorch, LangGraph, retrieval, multimodal workflows</dd></div>
            <div><dt>Software and cloud</dt><dd>Python, Go, Java, TypeScript, Postgres, AWS</dd></div>
            <div><dt>Certification</dt><dd>AWS Certified Solutions Architect – Associate</dd></div>
          </dl>
        </div>
      </section>

      <section class="shell experience" id="experience" aria-labelledby="experience-title">
        <h2 class="section-title" id="experience-title">Experience</h2>
        <ol class="timeline" role="list">${experience.map(experienceEntry).join('')}</ol>
        <a class="text-link" href="${resume}" download>Download résumé (PDF)</a>
      </section>

      <section class="contact" id="contact" aria-labelledby="contact-title">
        <div class="shell contact-inner">
          <div>
            <h2 class="section-title" id="contact-title">Contact me</h2>
            ${emailLink}
            ${profileLinks}
          </div>
          <form class="contact-form" method="post" aria-labelledby="contact-title">
            <label for="contact-name">Your name</label>
            <input id="contact-name" name="name" autocomplete="name" required>
            <label for="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" autocomplete="email" required>
            <label for="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows="5" required></textarea>
            <button type="submit" disabled>Send message</button>
            <p class="contact-status" role="status"></p>
            <noscript>Please use the email link to get in touch.</noscript>
          </form>
        </div>
      </section>
      <script src="assets/contact.js" defer></script>
    </main>`,
  });
}

export function casePage(project, index) {
  const next = projects[(index + 1) % projects.length];
  return page({
    title: `${project.name} · Aadesh Thoppae`,
    description: project.summary,
    root: '../../',
    className: 'case-page',
    main: `<main class="shell case-layout" id="main">
      <aside class="case-rail">
        <a class="text-link" href="../../index.html">Back to portfolio</a>
        <nav aria-label="Case studies">${projects.map(item => `<a href="../${item.id}/index.html"${item.id === project.id ? ' aria-current="page"' : ''}>${item.name}</a>`).join('')}</nav>
      </aside>
      <article class="case-content">
        <header class="case-intro">
          <p class="project-name">${project.name}</p>
          <h1>${project.title}</h1>
          <p class="case-summary">${project.summary}</p>
          <p class="case-role">${project.role}</p>
        </header>
        ${diagram(project.diagram, project.id)}
        ${project.evidence ? `<div class="finding"><strong>${project.evidence}</strong><p>${project.evidenceLabel}</p></div>` : ''}
        <div class="case-sections">${project.sections.map(([heading, body]) => `<section><h2>${heading}</h2><p>${body}</p></section>`).join('')}</div>
        <ul class="stack" aria-label="Tools and methods">${project.stack.map(item => `<li>${item}</li>`).join('')}</ul>
        ${project.code ? `<p><a class="text-link" href="${project.code}">View source on GitHub</a></p>` : ''}
        <a class="next-project" href="../${next.id}/index.html"><span>Next project</span><strong>${next.name}</strong></a>
      </article>
    </main>`,
  });
}
