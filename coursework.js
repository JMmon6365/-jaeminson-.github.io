(() => {
  const data = Array.isArray(window.COURSEWORK_DATA) ? window.COURSEWORK_DATA : [];

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const unique = (values) => [...new Set(values.filter(Boolean))];

  const applyTheme = () => {
    const root = document.documentElement;
    const button = $('#themeToggle');
    const label = button?.querySelector('.theme-toggle__label');
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const setTheme = (theme) => {
      root.dataset.theme = theme;
      localStorage.setItem('theme-preference', theme);
      if (label) label.textContent = theme === 'dark' ? 'Dark' : 'Light';
    };

    const stored = localStorage.getItem('theme-preference');
    setTheme(stored || (media.matches ? 'dark' : 'light'));

    button?.addEventListener('click', () => {
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  };

  const semesterSortKey = (semester) => {
    if (!semester) return 999999;
    const [yearPart, termPart = ''] = String(semester).split('-');
    const year = Number(yearPart) || 9999;
    const termOrder = {
      spring: 1,
      summer: 2,
      fall: 3,
      winter: 4,
    };
    return year * 10 + (termOrder[termPart.toLowerCase()] || 9);
  };

  const initializeFilters = () => {
    const subjectFilter = $('#subjectFilter');
    const classFilter = $('#classFilter');
    const semesterFilter = $('#semesterFilter');

    const subjects = unique(data.map((item) => item.Subject)).sort();
    const classes = unique(data.map((item) => item.Class)).sort();
    const semesters = unique(data.map((item) => item.Semester)).sort((a, b) => semesterSortKey(a) - semesterSortKey(b));

    const fill = (select, values, label) => {
      select.innerHTML = [`<option value="">All ${label}</option>`]
        .concat(values.map((value) => `<option value="${value}">${value}</option>`))
        .join('');
    };

    fill(subjectFilter, subjects, 'subjects');
    fill(classFilter, classes, 'levels');
    fill(semesterFilter, semesters, 'semesters');
  };

  const filteredRows = () => {
    const query = ($('#searchInput')?.value || '').trim().toLowerCase();
    const subject = $('#subjectFilter')?.value || '';
    const level = $('#classFilter')?.value || '';
    const semester = $('#semesterFilter')?.value || '';

    return data.filter((item) => {
      const haystack = [item.Coursework, item.Semester, item.Grade, item.Class, item.Subject]
        .join(' ')
        .toLowerCase();
      if (query && !haystack.includes(query)) return false;
      if (subject && item.Subject !== subject) return false;
      if (level && item.Class !== level) return false;
      if (semester && item.Semester !== semester) return false;
      return true;
    });
  };

  const renderStats = () => {
    const credits = data.reduce((sum, item) => sum + (Number(item.Credit) || 0), 0);
    const graduateCount = data.filter((item) => String(item.Class).includes('graduate')).length;
    const semesters = unique(data.map((item) => item.Semester)).length;
    const stats = [
      { value: String(data.length), label: 'Courses' },
      { value: String(credits), label: 'Credits' },
      { value: String(graduateCount), label: 'Graduate-level courses' },
      { value: String(semesters), label: 'Semesters' },
    ];

    $('#courseworkStats').innerHTML = stats
      .map(
        (item) => `
          <div class="stat-card card">
            <div class="stat-value">${item.value}</div>
            <div class="stat-label">${item.label}</div>
          </div>
        `,
      )
      .join('');
  };

  const renderTable = () => {
    const rows = filteredRows().sort((a, b) => semesterSortKey(a.Semester) - semesterSortKey(b.Semester));
    $('#resultCount').textContent = `${rows.length} course${rows.length === 1 ? '' : 's'} shown`;
    $('#courseworkTbody').innerHTML = rows
      .map(
        (item) => `
          <tr>
            <td>${item.Coursework || '-'}</td>
            <td>${item.Semester || '-'}</td>
            <td>${item.Credit || '-'}</td>
            <td>${item.Grade || '-'}</td>
            <td>${item.Class || '-'}</td>
            <td>${item.Subject || '-'}</td>
          </tr>
        `,
      )
      .join('');
  };

  const attachEvents = () => {
    ['searchInput', 'subjectFilter', 'classFilter', 'semesterFilter'].forEach((id) => {
      const node = document.getElementById(id);
      if (!node) return;
      node.addEventListener('input', renderTable);
      node.addEventListener('change', renderTable);
    });
  };

  const init = () => {
    document.getElementById('footerYear').textContent = String(new Date().getFullYear());
    applyTheme();
    initializeFilters();
    renderStats();
    renderTable();
    attachEvents();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
