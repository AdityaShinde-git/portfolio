import { resumeData } from '../../data/resumeData.js';

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

export function createContactAppContent() {
  const person = resumeData.personal;
  const container = document.createElement('div');
  container.className = 'contact-experience';

  container.innerHTML = `
    <header class="contact-nav">
      <a class="contact-wordmark" href="#home" aria-label="Return home">ADITYA SHINDE<span> / CONTACT</span></a>
      <span class="contact-nav-note">${escapeHTML(person.location)}</span>
      <a href="#work" data-portfolio-route="projects" class="contact-nav-link">SEE MY WORK ↗</a>
    </header>
    <div class="contact-scroll">
      <section class="contact-opening">
        <div class="contact-opening-copy">
          <p class="contact-kicker">FOR GOOD QUESTIONS & GOOD WORK</p>
          <h1>Have something<br />worth <em>building?</em></h1>
          <p class="contact-lede">I’m a backend and full-stack software engineer working across applications, APIs, and data systems. If there’s a role or a problem you think could be a fit, I’d be glad to hear from you.</p>
          <a class="contact-email-cta" href="mailto:${escapeHTML(person.email)}">Write me an email <span>↗</span></a>
        </div>
        <div class="contact-orbit-art" aria-hidden="true">
          <svg class="contact-network" viewBox="0 0 300 300" focusable="false">
            <g class="contact-network-lines">
              <path d="M40 77 91 56 132 82 184 47 252 78M40 77 57 143 119 133 132 82M184 47 208 117 252 78M57 143 88 209 149 190 208 117M149 190 187 245 244 211 208 117M88 209 50 252M244 211 263 158"/>
            </g>
            <g class="contact-network-points">
              <circle cx="40" cy="77" r="2.5"/><circle cx="91" cy="56" r="2"/>
              <circle cx="132" cy="82" r="2.5"/><circle cx="184" cy="47" r="2"/>
              <circle cx="252" cy="78" r="2.5"/><circle cx="57" cy="143" r="2"/>
              <circle cx="119" cy="133" r="2.5"/><circle cx="208" cy="117" r="2.5"/>
              <circle cx="88" cy="209" r="2"/><circle cx="149" cy="190" r="2.5"/>
              <circle cx="187" cy="245" r="2"/><circle cx="244" cy="211" r="2.5"/>
              <circle cx="50" cy="252" r="2"/><circle cx="263" cy="158" r="2"/>
            </g>
          </svg>
          <div class="contact-orbit orbit-a"></div><div class="contact-orbit orbit-b"></div>
          <div class="contact-orbit-core"><span></span><small>OPEN CHANNEL</small></div>
          <span class="contact-orbit-label orbit-label-a">SOFTWARE</span>
          <span class="contact-orbit-label orbit-label-b">SYSTEMS</span>
        </div>
      </section>
      <section class="contact-details">
        <div><span>EMAIL</span><a href="mailto:${escapeHTML(person.email)}">${escapeHTML(person.email)} <b>↗</b></a></div>
        <div><span>PHONE</span><a href="tel:${escapeHTML(person.phone.replace(/[^0-9+]/g, ''))}">${escapeHTML(person.phone)} <b>↗</b></a></div>
        <div><span>LOCATION</span><p>${escapeHTML(person.location)}</p></div>
        <div><span>ELSEWHERE</span><p><a href="${escapeHTML(person.githubUrl)}" target="_blank" rel="noreferrer">GitHub ↗</a><a href="${escapeHTML(person.linkedinUrl)}" target="_blank" rel="noreferrer">LinkedIn ↗</a></p></div>
      </section>
      <footer class="contact-footer"><span>THANK YOU FOR TAKING A LOOK.</span><a href="#resume" data-portfolio-route="resume">A LITTLE MORE ABOUT ME ↗</a></footer>
    </div>
  `;

  return container;
}
