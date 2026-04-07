(() => {
  const data = window.CV_SITE_DATA || {};

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  const text = (value) => (typeof value === 'string' ? value.trim() : '');
  const isNonEmpty = (value) => text(value).length > 0;
  const safeArray = (value) => (Array.isArray(value) ? value : []);

  const escapeHtml = (value = '') =>
    String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  const toExternalLink = (label, href, className = 'inline-link') => {
    if (!isNonEmpty(href)) return '';
    return `<a class="${className}" href="${escapeHtml(href)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`;
  };

  const setMeta = (selector, attr, value) => {
    if (!isNonEmpty(value)) return;
    const tag = $(selector);
    if (tag) tag.setAttribute(attr, value);
  };

  const hideIfEmpty = (sectionId, hasContent) => {
    const section = typeof sectionId === 'string' ? document.getElementById(sectionId) : sectionId;
    if (!section) return;
    section.classList.toggle('hidden', !hasContent);
    const navLink = $(`[data-nav-link][href="#${section.id}"]`);
    if (navLink) navLink.classList.toggle('hidden', !hasContent);
  };

  const renderHero = () => {
    const profile = data.profile || {};
    const seo = data.seo || {};

    const siteTitle = text(seo.title) || `${text(profile.name) || 'Your Name'} | Personal Website`;
    const siteDescription =
      text(seo.description) ||
      text(profile.intro) ||
      'Personal website showcasing CV, research, experience, projects, and contact information.';

    document.title = siteTitle;
    setMeta('meta[name="description"]', 'content', siteDescription);
    setMeta('meta[property="og:title"]', 'content', siteTitle);
    setMeta('meta[property="og:description"]', 'content', siteDescription);
    setMeta('meta[property="og:image"]', 'content', text(seo.ogImage));

    $('#brandName').textContent = text(profile.name) || 'Your Name';
    $('#footerName').textContent = text(profile.name) || 'Your Name';
    $('#heroKicker').textContent = text(profile.kicker);
    $('#heroName').textContent = text(profile.name) || 'Your Name';
    $('#heroHeadline').textContent = text(profile.headline);
    $('#heroIntro').textContent = text(profile.intro);

    const email = text(profile.email);
    const cvUrl = text(profile.cvUrl);

    const contactButton = $('#contactButton');
    if (email) {
      contactButton.href = `mailto:${email}`;
      contactButton.textContent = 'Email me';
    }

    const cvButton = $('#cvButton');
    if (cvUrl) {
      cvButton.href = cvUrl;
      cvButton.classList.remove('hidden');
    }

    const copyEmailButton = $('#copyEmailButton');
    if (email) {
      copyEmailButton.classList.remove('hidden');
      copyEmailButton.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(email);
          copyEmailButton.textContent = 'Copied';
          window.setTimeout(() => {
            copyEmailButton.textContent = 'Copy email';
          }, 1200);
        } catch {
          copyEmailButton.textContent = email;
          window.setTimeout(() => {
            copyEmailButton.textContent = 'Copy email';
          }, 2000);
        }
      });
    }

    const socialLinks = safeArray(profile.socialLinks).filter((item) => isNonEmpty(item?.href));
    $('#socialLinks').innerHTML = socialLinks
      .map(
        (item) =>
          `<li><a href="${escapeHtml(item.href)}" target="_blank" rel="noreferrer">${escapeHtml(
            item.label || item.href,
          )}</a></li>`,
      )
      .join('');

    const statusPill = $('#statusPill');
    if (isNonEmpty(profile.status)) {
      statusPill.textContent = profile.status;
      statusPill.classList.remove('hidden');
    }

    const quickFacts = [
      text(profile.affiliation),
      text(profile.location),
      ...safeArray(profile.facts).map(text).filter(Boolean),
    ].filter(Boolean);

    $('#quickFacts').innerHTML = quickFacts
      .map((item) => `<li><span class="fact-dot"></span><span>${escapeHtml(item)}</span></li>`)
      .join('');

    const stats = safeArray(data.stats).filter((item) => isNonEmpty(item?.value) || isNonEmpty(item?.label));
    $('#statsGrid').innerHTML = stats
      .map(
        (item) => `
          <div class="stat-card card">
            <div class="stat-value">${escapeHtml(item.value || '')}</div>
            <div class="stat-label">${escapeHtml(item.label || '')}</div>
          </div>
        `,
      )
      .join('');

    const avatarWrap = $('#avatarWrap');
    const avatarUrl = text(profile.avatar);
    const initials = text(profile.initials) || (text(profile.name).match(/[A-Za-z]/g) || ['Y', 'N']).slice(0, 2).join('');
    if (avatarUrl) {
      avatarWrap.innerHTML = `<img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(
        profile.name || 'Profile photo',
      )}" />`;
    } else {
      $('#avatarInitials').textContent = initials.toUpperCase();
    }
  };

  const renderAbout = () => {
    const about = data.about || {};
    $('#aboutKicker').textContent = text(about.kicker) || 'Profile';
    $('#aboutTitle').textContent = text(about.title) || 'About';
    $('#aboutLead').textContent = text(about.lead);

    const paragraphs = safeArray(about.paragraphs).filter(Boolean);
    $('#aboutParagraphs').innerHTML = paragraphs.map((item) => `<p>${escapeHtml(item)}</p>`).join('');

    const focusAreas = safeArray(about.focusAreas).filter((item) => isNonEmpty(item?.title));
    $('#focusGrid').innerHTML = focusAreas
      .map(
        (item) => `
          <article class="card focus-card">
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description || '')}</p>
            <div class="tag-list">
              ${safeArray(item.tags)
                .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
                .join('')}
            </div>
          </article>
        `,
      )
      .join('');
  };

  const renderExperience = () => {
    const items = safeArray(data.experience).filter((item) => isNonEmpty(item?.role) || isNonEmpty(item?.organization));
    const list = $('#experienceList');

    list.innerHTML = items
      .map(
        (item) => `
          <article class="timeline-item">
            <div class="timeline-marker" aria-hidden="true"></div>
            <div class="timeline-card card">
              <div class="entry-topline">
                <span class="entry-period">${escapeHtml(item.period || '')}</span>
                ${isNonEmpty(item.type) ? `<span class="entry-type">${escapeHtml(item.type)}</span>` : ''}
              </div>
              <h3>${escapeHtml(item.role || '')}</h3>
              <p class="entry-meta">${escapeHtml(item.organization || '')}${
                isNonEmpty(item.location) ? ` · ${escapeHtml(item.location)}` : ''
              }</p>
              ${isNonEmpty(item.summary) ? `<p class="entry-summary">${escapeHtml(item.summary)}</p>` : ''}
              ${
                safeArray(item.highlights).length
                  ? `<ul class="bullet-list">${safeArray(item.highlights)
                      .map((point) => `<li>${escapeHtml(point)}</li>`)
                      .join('')}</ul>`
                  : ''
              }
              ${
                safeArray(item.links).filter((link) => isNonEmpty(link?.href)).length
                  ? `<div class="entry-links">${safeArray(item.links)
                      .filter((link) => isNonEmpty(link?.href))
                      .map((link) => toExternalLink(link.label || 'Link', link.href))
                      .join('')}</div>`
                  : ''
              }
            </div>
          </article>
        `,
      )
      .join('');

    hideIfEmpty('experience', items.length > 0);
  };

  const renderProjects = () => {
    const items = safeArray(data.projects).filter((item) => isNonEmpty(item?.name));
    const grid = $('#projectsGrid');

    grid.innerHTML = items
      .map(
        (item) => `
          <article class="card project-card">
            <div class="project-topline">
              <h3>${escapeHtml(item.name)}</h3>
              ${isNonEmpty(item.year) ? `<span class="project-year">${escapeHtml(item.year)}</span>` : ''}
            </div>
            <p>${escapeHtml(item.description || '')}</p>
            ${isNonEmpty(item.impact) ? `<p class="project-impact">${escapeHtml(item.impact)}</p>` : ''}
            <div class="tag-list">
              ${safeArray(item.tags).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}
            </div>
            <div class="project-links">
              ${toExternalLink('Project', item.url)}
              ${toExternalLink('Repository', item.repo)}
            </div>
          </article>
        `,
      )
      .join('');

    hideIfEmpty('projects', items.length > 0);
  };

  const renderPublications = () => {
    const items = safeArray(data.publications).filter((item) => isNonEmpty(item?.title));
    const list = $('#publicationsList');

    list.innerHTML = items
      .map(
        (item) => `
          <article class="card publication-item">
            <div class="publication-year">${escapeHtml(item.year || '')}</div>
            <div class="publication-body">
              <h3>${escapeHtml(item.title)}</h3>
              <p class="publication-meta">${escapeHtml(item.venue || '')}${
                isNonEmpty(item.authors) ? ` · ${escapeHtml(item.authors)}` : ''
              }</p>
              ${isNonEmpty(item.note) ? `<p>${escapeHtml(item.note)}</p>` : ''}
              ${toExternalLink('Open', item.link)}
            </div>
          </article>
        `,
      )
      .join('');

    hideIfEmpty('publications', items.length > 0);
  };

  const renderEducation = () => {
    const items = safeArray(data.education).filter((item) => isNonEmpty(item?.degree) || isNonEmpty(item?.institution));
    $('#educationList').innerHTML = items
      .map(
        (item) => `
          <article class="card credential-card">
            <div class="entry-topline">
              <h3>${escapeHtml(item.degree || '')}</h3>
              ${isNonEmpty(item.period) ? `<span class="entry-type">${escapeHtml(item.period)}</span>` : ''}
            </div>
            <p class="entry-meta">${escapeHtml(item.institution || '')}${
              isNonEmpty(item.location) ? ` · ${escapeHtml(item.location)}` : ''
            }</p>
            ${
              safeArray(item.details).length
                ? `<ul class="bullet-list compact">${safeArray(item.details)
                    .map((detail) => `<li>${escapeHtml(detail)}</li>`)
                    .join('')}</ul>`
                : ''
            }
          </article>
        `,
      )
      .join('');
  };

  const renderAwards = () => {
    const items = safeArray(data.awards).filter((item) => isNonEmpty(item?.title) || isNonEmpty(item?.issuer));
    $('#awardsList').innerHTML = items
      .map(
        (item) => `
          <article class="card credential-card">
            <div class="entry-topline">
              <h3>${escapeHtml(item.title || '')}</h3>
              ${isNonEmpty(item.year) ? `<span class="entry-type">${escapeHtml(item.year)}</span>` : ''}
            </div>
            ${isNonEmpty(item.issuer) ? `<p class="entry-meta">${escapeHtml(item.issuer)}</p>` : ''}
            ${isNonEmpty(item.detail) ? `<p>${escapeHtml(item.detail)}</p>` : ''}
          </article>
        `,
      )
      .join('');
  };

  const renderSkills = () => {
    const items = safeArray(data.skills).filter((item) => isNonEmpty(item?.group));
    $('#skillsGrid').innerHTML = items
      .map(
        (item) => `
          <article class="card skill-card">
            <h3>${escapeHtml(item.group)}</h3>
            <div class="tag-list">
              ${safeArray(item.items).map((skill) => `<span class="tag soft">${escapeHtml(skill)}</span>`).join('')}
            </div>
          </article>
        `,
      )
      .join('');

    hideIfEmpty('skills', items.length > 0);
  };

  const renderContact = () => {
    const profile = data.profile || {};
    const contact = data.contact || {};

    const email = text(profile.email);
    const location = text(profile.location);
    const availability = text(profile.availability);

    $('#contactTitle').textContent = text(contact.title) || 'Let’s connect';
    $('#contactDescription').textContent = text(contact.description) || '';
    const locationEl = $('#contactLocation');
    const availabilityEl = $('#contactAvailability');

    if (location) {
      locationEl.textContent = location;
      locationEl.classList.remove('hidden');
    } else {
      locationEl.classList.add('hidden');
    }

    if (availability) {
      availabilityEl.textContent = availability;
      availabilityEl.classList.remove('hidden');
    } else {
      availabilityEl.classList.add('hidden');
    }

    const emailLink = $('#contactEmailLink');
    if (email) {
      emailLink.href = `mailto:${email}`;
      emailLink.textContent = email;
    } else {
      emailLink.remove();
    }
  };

  const renderFooter = () => {
    $('#footerNote').textContent = text(data.footer?.note) || '';
    $('#footerYear').textContent = String(new Date().getFullYear());
  };

  const renderTemplateBanner = () => {
    const banner = $('#templateBanner');
    if (data.templateMode) {
      banner.innerHTML =
        '<div class="container"><strong>Template mode:</strong> this site is ready for GitHub Pages, but the text is still placeholder content. Replace <code>content.js</code> with your actual CV data.</div>';
      banner.classList.remove('hidden');
    }
  };

  const setupThemeToggle = () => {
    const root = document.documentElement;
    const button = $('#themeToggle');
    const label = $('.theme-toggle__label', button);
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (theme) => {
      root.dataset.theme = theme;
      localStorage.setItem('theme-preference', theme);
      label.textContent = theme === 'dark' ? 'Dark' : 'Light';
    };

    const stored = localStorage.getItem('theme-preference');
    applyTheme(stored || (media.matches ? 'dark' : 'light'));

    button.addEventListener('click', () => {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  };

  const setupMobileNav = () => {
    const nav = $('#siteNav');
    const button = $('#navToggle');

    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
      document.body.classList.toggle('nav-open', !expanded);
    });

    $$('[data-nav-link]').forEach((link) => {
      link.addEventListener('click', () => {
        button.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        document.body.classList.remove('nav-open');
      });
    });
  };

  const setupActiveNav = () => {
    const sections = $$('main section[id]').filter((section) => !section.classList.contains('hidden'));
    const links = $$('[data-nav-link]');
    if (!('IntersectionObserver' in window) || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 },
    );

    sections.forEach((section) => observer.observe(section));
  };

  const injectStructuredData = () => {
    const profile = data.profile || {};
    const payload = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: text(profile.name),
      email: isNonEmpty(profile.email) ? `mailto:${text(profile.email)}` : undefined,
      jobTitle: text(profile.headline),
      homeLocation: text(profile.location),
      sameAs: safeArray(profile.socialLinks)
        .filter((item) => isNonEmpty(item?.href))
        .map((item) => item.href),
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(payload);
    document.head.appendChild(script);
  };

  const init = () => {
    renderHero();
    renderAbout();
    renderExperience();
    renderProjects();
    renderPublications();
    renderEducation();
    renderAwards();
    renderSkills();
    renderContact();
    renderFooter();
    renderTemplateBanner();
    setupThemeToggle();
    setupMobileNav();
    setupActiveNav();
    injectStructuredData();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
