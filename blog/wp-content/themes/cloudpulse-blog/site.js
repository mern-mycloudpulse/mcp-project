const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function playVideos(shell) {
  if (reducedMotion.matches) return;
  shell.querySelectorAll('video[data-src]').forEach((video) => {
    if (!video.src) video.src = video.dataset.src;
    video.muted = true;
    try {
      video.currentTime = 0;
    } catch {
      // Metadata is not loaded yet; playback starts from the beginning anyway.
    }
    video.play()?.catch(() => {});
  });
}

function resetVideos(shell) {
  shell.querySelectorAll('video').forEach((video) => {
    video.pause();
    try {
      video.currentTime = 0;
    } catch {
      // Metadata is not loaded yet; the video is already paused.
    }
  });
}

document.querySelectorAll('[data-cp-header]').forEach((header) => {
  const triggers = [...header.querySelectorAll('.mega-trigger[data-mega]')];
  const burger = header.querySelector('.burger');
  const drawer = header.querySelector('.drawer');
  let activeId = null;
  let closeTimer = null;
  let unmountTimer = null;

  const shellFor = (id) => header.querySelector(`#cp-mega-${id}`);
  const clearTimers = () => {
    clearTimeout(closeTimer);
    clearTimeout(unmountTimer);
  };

  const setTriggerState = (id, on) => {
    const trigger = triggers.find((item) => item.dataset.mega === id);
    if (!trigger) return;
    const link = trigger.querySelector('a');
    trigger.classList.toggle('is-on', on);
    link.classList.toggle('is-on', on);
    link.setAttribute('aria-expanded', String(on));
    link.querySelector('.chev')?.classList.toggle('is-up', on);
  };

  const selectPanel = (shell, panelId) => {
    shell.querySelectorAll('[data-mega-cat]').forEach((cat) => cat.classList.toggle('is-on', cat.dataset.megaCat === panelId));
    shell.querySelectorAll('[data-mega-links]').forEach((list) => {
      list.hidden = list.dataset.megaLinks !== panelId;
    });
  };

  const unmount = (id) => {
    const shell = shellFor(id);
    shell.hidden = true;
    shell.classList.remove('is-closing');
    shell.removeAttribute('aria-hidden');
    resetVideos(shell);
    setTriggerState(id, false);
  };

  const open = (id) => {
    clearTimers();
    if (activeId && activeId !== id) unmount(activeId);
    const shell = shellFor(id);
    if (activeId !== id) {
      const firstCat = shell.querySelector('[data-mega-cat]');
      if (firstCat) selectPanel(shell, firstCat.dataset.megaCat);
      shell.hidden = false;
      playVideos(shell);
    }
    shell.classList.remove('is-closing');
    shell.removeAttribute('aria-hidden');
    activeId = id;
    setTriggerState(id, true);
    header.classList.toggle('is-mega-open', id !== 'digital');
  };

  const close = () => {
    if (!activeId) return;
    clearTimers();
    const id = activeId;
    const shell = shellFor(id);
    shell.classList.add('is-closing');
    shell.setAttribute('aria-hidden', 'true');
    unmountTimer = setTimeout(() => {
      unmount(id);
      activeId = null;
      header.classList.remove('is-mega-open');
    }, 260);
  };

  const scheduleClose = () => {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(close, 120);
  };

  const keepOpen = () => {
    clearTimers();
    if (!activeId) return;
    const shell = shellFor(activeId);
    shell.classList.remove('is-closing');
    shell.removeAttribute('aria-hidden');
  };

  triggers.forEach((trigger) => {
    const id = trigger.dataset.mega;
    trigger.addEventListener('mouseenter', () => open(id));
    trigger.querySelector('a').addEventListener('focus', () => open(id));
  });

  header.querySelector('.nav').addEventListener('mouseenter', keepOpen);
  header.addEventListener('mouseleave', scheduleClose);
  header.querySelectorAll('.mega-shell').forEach((shell) => {
    shell.addEventListener('mouseenter', keepOpen);
    shell.addEventListener('mouseleave', scheduleClose);
    shell.querySelectorAll('[data-mega-cat]').forEach((cat) => {
      const select = () => selectPanel(shell, cat.dataset.megaCat);
      cat.addEventListener('mouseenter', select);
      cat.addEventListener('focus', select);
    });
  });

  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });

  const setDrawer = (open) => {
    drawer.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    burger.textContent = open ? '✕' : '☰';
  };

  burger.addEventListener('click', () => setDrawer(drawer.hidden));

  const drawerToggles = [...drawer.querySelectorAll('.drawer-toggle')];
  drawerToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const expand = toggle.getAttribute('aria-expanded') !== 'true';
      drawerToggles.forEach((other) => {
        const on = other === toggle && expand;
        other.classList.toggle('is-on', on);
        other.setAttribute('aria-expanded', String(on));
        other.querySelector('.chev')?.classList.toggle('is-up', on);
        drawer.querySelector(`#${other.getAttribute('aria-controls')}`).hidden = !on;
      });
    });
  });
});

const countries = (window.cloudpulseCountries || []).map(([code, iso, name, digits]) => ({ code, iso, name, digits }));
const fixedLengthCountries = new Set(['in', 'us', 'ca', 'ae', 'sg', 'au', 'cn', 'fr', 'sa', 'pk', 'bd']);
const flagUrl = (iso) => `https://flagcdn.com/w40/${iso.toLowerCase()}.png`;

function findCountry(code, iso) {
  return countries.find((country) => country.code === code && country.iso === iso)
    || countries.find((country) => country.code === code)
    || countries[0]
    || { code: '+91', iso: 'in', name: 'India', digits: 10 };
}

function phoneLimits(code, iso) {
  const country = findCountry(code, iso);
  const fixed = fixedLengthCountries.has(country.iso);
  return {
    name: country.name,
    min: fixed ? country.digits : Math.max(4, country.digits - 2),
    max: fixed ? country.digits : country.digits + 2,
  };
}

function validateAttachment(file) {
  const name = file.name.toLowerCase();
  if (!['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png'].some((ext) => name.endsWith(ext))) {
    return 'Only PDF, DOC, DOCX, JPG or PNG files are allowed.';
  }
  if (file.size > 10 * 1024 * 1024) return 'File must be 10 MB or smaller.';
  return null;
}

function setupCountryPicker(form, onChange) {
  const root = form.querySelector('.cm-code');
  const trigger = root.querySelector('.cm-code-trigger');
  const input = form.querySelector('[name="country_code"]');
  const pinMenu = Boolean(form.matches('[data-cp-cta-form]'));
  let menu = null;

  const selected = () => findCountry(input.value, input.dataset.iso);

  const select = (country) => {
    input.value = country.code;
    input.dataset.iso = country.iso;
    trigger.setAttribute('aria-label', `Country code ${country.code}`);
    trigger.querySelector('.cm-flag').src = flagUrl(country.iso);
    trigger.querySelector('span').textContent = country.code;
    closeMenu();
    trigger.focus();
    onChange();
  };

  const renderList = (list, query) => {
    const q = query.trim().toLowerCase();
    const current = selected();
    const matches = q
      ? countries.filter((c) => c.name.toLowerCase().includes(q) || c.code.includes(q) || c.iso.includes(q))
      : countries;
    list.replaceChildren();
    if (!matches.length) {
      const empty = document.createElement('li');
      empty.className = 'cm-code-empty';
      empty.textContent = 'No countries found';
      list.append(empty);
      return;
    }
    matches.forEach((country) => {
      const active = country.iso === current.iso && country.code === current.code;
      const item = document.createElement('li');
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(active));
      const button = document.createElement('button');
      button.type = 'button';
      if (active) button.className = 'is-active';
      const flag = document.createElement('img');
      Object.assign(flag, { className: 'cm-flag', src: flagUrl(country.iso), alt: '', width: 20, height: 14, loading: 'lazy' });
      const name = document.createElement('span');
      name.className = 'cm-code-name';
      name.textContent = country.name;
      const value = document.createElement('span');
      value.className = 'cm-code-value';
      value.textContent = country.code;
      button.append(flag, name, value);
      button.addEventListener('click', () => select(country));
      item.append(button);
      list.append(item);
    });
  };

  const onPointer = (event) => {
    if (root.contains(event.target) || menu?.contains(event.target)) return;
    closeMenu();
  };
  const onKey = (event) => {
    if (event.key === 'Escape') closeMenu();
  };

  function placeMenu() {
    if (!menu || !pinMenu) return;
    const rect = trigger.getBoundingClientRect();
    const pad = 12;
    const width = Math.min(280, Math.max(220, window.innerWidth - pad * 2));
    let left = rect.left;
    if (left + width > window.innerWidth - pad) left = window.innerWidth - pad - width;
    if (left < pad) left = pad;

    const spaceBelow = window.innerHeight - rect.bottom - pad;
    const spaceAbove = rect.top - pad;
    const openBelow = spaceBelow >= 180 || spaceBelow >= spaceAbove;
    const list = menu.querySelector('.cm-code-list');
    const maxList = Math.min(220, Math.max(100, (openBelow ? spaceBelow : spaceAbove) - 56));

    menu.style.position = 'fixed';
    menu.style.zIndex = '10050';
    menu.style.width = `${width}px`;
    menu.style.left = `${left}px`;
    menu.style.right = 'auto';
    menu.style.maxWidth = `calc(100vw - ${pad * 2}px)`;
    if (openBelow) {
      menu.style.top = `${rect.bottom + 6}px`;
      menu.style.bottom = 'auto';
    } else {
      menu.style.top = 'auto';
      menu.style.bottom = `${window.innerHeight - rect.top + 6}px`;
    }
    if (list) list.style.maxHeight = `${maxList}px`;
  }

  function closeMenu() {
    if (!menu) return;
    menu.remove();
    menu = null;
    root.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
    document.removeEventListener('mousedown', onPointer);
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('resize', placeMenu);
    window.removeEventListener('scroll', placeMenu, true);
  }

  const openMenu = () => {
    menu = document.createElement('div');
    menu.className = 'cm-code-menu';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', 'Country codes');
    const search = document.createElement('div');
    search.className = 'cm-code-search';
    const query = document.createElement('input');
    Object.assign(query, { type: 'search', placeholder: 'Search country or code' });
    query.setAttribute('aria-label', 'Search country');
    search.append(query);
    const list = document.createElement('ul');
    list.className = 'cm-code-list';
    query.addEventListener('input', () => renderList(list, query.value));
    menu.append(search, list);
    renderList(list, '');
    if (pinMenu) {
      document.body.append(menu);
      placeMenu();
      window.addEventListener('resize', placeMenu);
      window.addEventListener('scroll', placeMenu, true);
    } else {
      root.append(menu);
    }
    root.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    setTimeout(() => query.focus(), 30);
  };

  trigger.addEventListener('click', () => (menu ? closeMenu() : openMenu()));
}

document.querySelectorAll('.foot-digital-form').forEach((form) => {
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('.dig-form-error[role="alert"]');
  const captchaInput = form.querySelector('[data-captcha]');
  const captchaLabel = form.querySelector('.dig-captcha > span');
  const countryInput = form.querySelector('[name="country_code"]');
  const mobile = form.querySelector('[name="mobile"]');
  const phone = form.querySelector('.dig-phone');
  const fileInput = form.querySelector('[name="attachment"]');
  const attach = form.querySelector('.dig-attach');
  const attachCopy = form.querySelector('.dig-attach-copy');
  const attachClear = form.querySelector('.dig-attach-clear');
  const attachWrap = form.querySelector('.dig-attach-wrap');
  const attachmentUi = Boolean(fileInput && attach && attachCopy && attachClear && attachWrap);
  let captcha = 0;

  const newCaptcha = () => {
    const a = 1 + Math.floor(Math.random() * 8);
    const b = 1 + Math.floor(Math.random() * 8);
    captcha = a + b;
    captchaLabel.textContent = `${a} + ${b} =`;
    button.disabled = false;
  };

  const rules = {
    full_name: (value) => {
      if (!value) return 'Name is required';
      if (value.length < 2) return 'Enter your full name';
      return value.length > 120 ? 'Name is too long' : null;
    },
    email: (value) => {
      if (!value) return 'Email is required';
      if (value.length > 200) return 'Email is too long';
      return value.includes('@') ? null : 'Enter a valid email';
    },
    mobile: (value) => {
      const digits = value.replace(/\D/g, '');
      if (!digits) return null;
      const { name, min, max } = phoneLimits(countryInput.value, countryInput.dataset.iso);
      if (digits.length >= min && digits.length <= max) return null;
      return min === max
        ? `Enter exactly ${min} digits for ${name} (${countryInput.value})`
        : `Enter ${min}–${max} digits for ${name} (${countryInput.value})`;
    },
    message: (value) => {
      if (!value) return 'Tell us about the project';
      if (value.length < 12) return 'Please add a bit more detail';
      return value.length > 5000 ? 'Please keep the brief under 5,000 characters' : null;
    },
    captcha: (value) => {
      if (!value) return 'Solve the captcha';
      return Number(value) === captcha ? null : 'Incorrect answer';
    },
  };

  const fieldFor = (name) => (name === 'captcha' ? captchaInput : form.elements[name]);

  const errorSlot = (name) => {
    if (name === 'mobile') return phone;
    if (name === 'captcha') return captchaInput.closest('.foot-contact-captcha');
    return fieldFor(name).closest('.dig-field');
  };

  const showError = (name, message) => {
    const field = fieldFor(name);
    const slot = errorSlot(name);
    let error = slot.querySelector(':scope > em');
    field.classList.toggle('is-invalid', Boolean(message));
    field.setAttribute('aria-invalid', String(Boolean(message)));
    if (name === 'mobile') phone.classList.toggle('has-error', Boolean(message));
    if (!message) {
      error?.remove();
      return;
    }
    if (!error) {
      error = document.createElement('em');
      if (name === 'mobile') error.className = 'dig-form-error dig-phone-error';
      if (name === 'captcha') error.className = 'dig-form-error';
      slot.append(error);
    }
    error.textContent = message;
  };

  const validate = (name) => {
    const message = rules[name](fieldFor(name).value.trim());
    showError(name, message);
    return !message;
  };

  Object.keys(rules).forEach((name) => {
    const field = fieldFor(name);
    field.addEventListener('blur', () => validate(name));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validate(name);
    });
  });

  mobile.addEventListener('input', () => {
    const { max } = phoneLimits(countryInput.value, countryInput.dataset.iso);
    const clean = mobile.value.replace(/\D/g, '').slice(0, max);
    if (clean !== mobile.value) mobile.value = clean;
  });

  setupCountryPicker(form, () => {
    if (!mobile.value) {
      showError('mobile', null);
      return;
    }
    mobile.value = mobile.value.slice(0, phoneLimits(countryInput.value, countryInput.dataset.iso).max);
    validate('mobile');
  });

  if (attachmentUi) {
    const showAttachmentError = (message) => {
      let error = attachWrap.parentElement.querySelector(':scope > .dig-form-error');
      if (!message) {
        error?.remove();
        return;
      }
      if (!error) {
        error = document.createElement('em');
        error.className = 'dig-form-error';
        error.setAttribute('role', 'alert');
        attachWrap.after(error);
      }
      error.textContent = message;
    };

    const setFile = (file) => {
      attach.classList.toggle('has-file', Boolean(file));
      attachCopy.textContent = file ? file.name : attachCopy.dataset.empty;
      attachClear.hidden = !file;
    };

    fileInput.addEventListener('change', () => {
      const file = fileInput.files[0];
      if (!file) return;
      const problem = validateAttachment(file);
      showAttachmentError(problem);
      if (problem) fileInput.value = '';
      setFile(problem ? null : file);
    });

    attachClear.addEventListener('click', () => {
      fileInput.value = '';
      showAttachmentError(null);
      setFile(null);
    });
  }

  newCaptcha();

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.hidden = true;

    const invalid = ['full_name', 'email', 'mobile', 'message'].filter((name) => !validate(name));
    if (invalid.length) {
      fieldFor(invalid[0]).focus();
      return;
    }
    if (!validate('captcha')) {
      if (captchaInput.value.trim()) {
        showError('captcha', 'Incorrect CAPTCHA');
        newCaptcha();
      }
      captchaInput.focus();
      return;
    }

    // JSON (no attachment) — multipart FormData through Cloudflare can return 520.
    const body = {
      full_name: form.elements.full_name.value.trim(),
      email: form.elements.email.value.trim(),
      mobile: form.elements.mobile.value.trim(),
      budget: form.elements.budget.value.trim(),
      message: form.elements.message.value.trim(),
      country_code: mobile.value ? countryInput.value : '',
    };

    button.disabled = true;
    button.textContent = 'Sending…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result) {
        throw new Error(result?.error || 'Unable to send your inquiry. Please try again.');
      }
      window.location.assign(form.dataset.thankYou);
    } catch (error) {
      status.textContent = error.message;
      status.hidden = false;
      captchaInput.value = '';
      button.textContent = 'Submit Now';
      newCaptcha();
    }
  });
});

document.querySelectorAll('[data-cp-cta-message]').forEach((field) => {
  const base = 32;
  const syncHeight = () => {
    field.classList.remove('is-expanded');
    field.style.height = `${base}px`;
    field.style.overflowY = 'hidden';
    const needed = field.scrollHeight;
    if (needed <= base + 4 && !field.value.trim()) {
      field.style.height = `${base}px`;
      return;
    }
    const next = Math.min(120, Math.max(base, needed));
    field.style.height = `${next}px`;
    field.classList.toggle('is-expanded', next > base + 4);
    field.style.overflowY = next >= 120 ? 'auto' : 'hidden';
  };
  field.addEventListener('input', syncHeight);
  syncHeight();
});

document.querySelectorAll('[data-cp-toc]').forEach((root) => {
  const links = [...root.querySelectorAll('[data-cp-toc-link]')];
  const article = document.querySelector('[data-cp-article]');
  if (!article || !links.length) return;

  const headings = links
    .map((link) => document.getElementById(link.dataset.cpTocLink))
    .filter(Boolean);
  if (!headings.length) return;

  let lockedUntil = 0;

  const headerOffset = () => {
    const header = document.querySelector('[data-cp-header]') || document.querySelector('.header');
    const height = header ? header.getBoundingClientRect().height : 78;
    return Math.round(height + 24);
  };

  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.cpTocLink === id);
    });
  };

  const syncFromScroll = () => {
    if (window.matchMedia('(max-width: 920px)').matches) return;
    if (Date.now() < lockedUntil) return;

    const offset = headerOffset();
    let current = headings[0].id;
    headings.forEach((heading) => {
      // Match sticky header + scroll-margin so the visible section wins.
      if (heading.getBoundingClientRect().top - offset <= 2) {
        current = heading.id;
      }
    });

    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (nearBottom) current = headings[headings.length - 1].id;
    setActive(current);
  };

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.dataset.cpTocLink;
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      setActive(id);
      lockedUntil = Date.now() + 900;

      const top = window.scrollY + target.getBoundingClientRect().top - headerOffset();
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      if (history.replaceState) {
        history.replaceState(null, '', `#${id}`);
      } else {
        window.location.hash = id;
      }
    });
  });

  window.addEventListener('scroll', syncFromScroll, { passive: true });
  window.addEventListener('resize', syncFromScroll);
  syncFromScroll();
});

document.querySelectorAll('[data-cp-cat-scroll]').forEach((wrap) => {
  const track = wrap.querySelector('.cp-blog-categories');
  const prev = wrap.querySelector('.cp-blog-cat-arrow--prev');
  const next = wrap.querySelector('.cp-blog-cat-arrow--next');
  if (!track || !prev || !next) return;

  const update = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    const canScroll = maxScroll > 4;
    prev.hidden = !canScroll || track.scrollLeft <= 2;
    next.hidden = !canScroll || track.scrollLeft >= maxScroll - 2;
  };

  const scrollByAmount = (dir) => {
    track.scrollBy({ left: dir * Math.max(160, Math.floor(track.clientWidth * 0.7)), behavior: 'smooth' });
  };

  prev.addEventListener('click', () => scrollByAmount(-1));
  next.addEventListener('click', () => scrollByAmount(1));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});
