'use strict';

const list = value => Array.isArray(value) ? value : (value ? [value] : []);
function matchesEntry(entry, query, filter) {
  const needle = query.trim().toLowerCase();
  const fields = [entry.name, entry.id, entry.description, entry.author, ...list(entry.category), ...list(entry.requiresCli), ...list(entry.mcp?.requiredSecrets).map(secret => typeof secret === 'string' ? secret : secret.env)];
  const matchesQuery = !needle || fields.some(value => String(value || '').toLowerCase().includes(needle));
  const matchesFilter = filter === 'All' || (filter === 'Skills' && entry.kind === 'skill') || (filter === 'MCP Servers' && entry.kind === 'mcp') || list(entry.category).some(category => String(category).toLowerCase() === filter.toLowerCase());
  return matchesQuery && matchesFilter;
}
function shellArg(arg) {
  const value = String(arg);
  return /^[a-zA-Z0-9_@%+=:,./-]+$/.test(value) ? value : "'" + value.replace(/'/g, "'\"'\"'") + "'";
}
function installUrl(id, base) {
  const params = new URLSearchParams({id});
  const url = new URL(base);
  if (['http:', 'https:'].includes(url.protocol) && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) params.set('registry', new URL('./registry.v1.json', url).href);
  return `blackteam://install?${params}`;
}
if (typeof module !== 'undefined') module.exports = {matchesEntry, installUrl};

if (typeof document !== 'undefined') {
  const cards = document.querySelector('#cards');
  const status = document.querySelector('#catalog-status');
  const count = document.querySelector('#result-count');
  const search = document.querySelector('#search');
  const filters = [...document.querySelectorAll('.filter')];
  let entries = [];
  let selected = 'All';
  const el = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text != null) node.textContent = text; return node; };
  const safeLink = value => { try { const url = new URL(value, document.baseURI); return ['http:', 'https:'].includes(url.protocol) ? url.href : null; } catch { return null; } };
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    const input = document.createElement('textarea'); input.value = text; input.style.position = 'fixed'; input.style.opacity = '0'; document.body.append(input); input.select();
    const success = document.execCommand('copy'); input.remove(); if (!success) throw new Error('Copy failed');
  }
  function cardFor(entry) {
    const card = el('article', 'card');
    const main = el('div', 'card-main');
    const top = el('div', 'card-top');
    top.append(el('div', 'card-icon', entry.kind === 'skill' ? 'S' : 'M'));
    const badges = el('div', 'badges'); badges.append(el('span', 'badge', entry.kind === 'skill' ? 'Skill' : 'MCP server'), el('span', 'badge', entry.license || 'License not specified')); top.append(badges);
    main.append(top, el('h3', '', entry.name), el('p', 'author', `By ${entry.author}`), el('p', 'description', entry.description));
    const requirements = el('div', 'requirements');
    for (const cli of list(entry.requiresCli)) requirements.append(el('span', 'requirement', `CLI: ${cli}`));
    for (const secret of list(entry.mcp?.requiredSecrets)) requirements.append(el('span', 'requirement', `Secret: ${typeof secret === 'string' ? secret : secret.env}`));
    if (!requirements.childNodes.length) requirements.append(el('span', 'requirement', 'No CLI or secrets required'));
    main.append(requirements);
    if (entry.manualConfiguration) main.append(el('p', 'configuration-note', entry.manualConfiguration));
    const actions = el('div', 'actions');
    const install = el('a', 'primary', 'Install in Black Team'); install.href = installUrl(entry.id, location.href);
    const copy = el('button', 'secondary', 'Copy CLI'); copy.type = 'button'; copy.addEventListener('click', async () => { try { await copyText(`bt registry install ${entry.id}`); copy.textContent = 'Copied'; } catch { copy.textContent = 'Copy failed'; } setTimeout(() => { copy.textContent = 'Copy CLI'; }, 1800); });
    actions.append(install, copy); main.append(actions); card.append(main);
    const details = el('details', 'preview'); const summary = el('summary', '', 'Preview details'); const body = el('div', 'preview-body'); details.append(summary, body);
    let loaded = false;
    details.addEventListener('toggle', async () => {
      if (!details.open || loaded) return;
      body.replaceChildren();
      if (entry.kind === 'skill') {
        const content = el('pre', '', 'Loading skill…'); body.append(content);
        try { const response = await fetch(entry.skill?.url || entry.url); if (!response.ok) throw new Error('Could not load'); content.textContent = await response.text(); loaded = true; }
        catch { content.textContent = 'Could not load this skill. Check your connection and reopen this preview.'; body.replaceChildren(); body.append(content); }
      } else { const command = [entry.mcp?.command, ...list(entry.mcp?.args)].filter(Boolean).map(shellArg).join(' '); body.append(el('p', '', 'Command'), el('pre', '', command || 'Command unavailable')); loaded = true; }
      const source = safeLink(entry.sourceUrl || entry.skill?.url || entry.url); if (source) { const link = el('a', '', 'View source'); link.href = source; link.target = '_blank'; link.rel = 'noopener noreferrer'; body.append(link); }
    });
    card.append(details); return card;
  }
  function render() {
    const filtered = entries.filter(entry => matchesEntry(entry, search.value, selected));
    cards.replaceChildren(...filtered.map(cardFor));
    count.textContent = `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;
    status.textContent = filtered.length ? '' : 'No results. Try a different search or filter.';
  }
  filters.forEach(button => button.addEventListener('click', () => { selected = button.dataset.filter; filters.forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); }); render(); }));
  search.addEventListener('input', render);
  fetch('./registry.v1.json').then(response => { if (!response.ok) throw new Error('Registry unavailable'); return response.json(); }).then(registry => { if (!Array.isArray(registry.entries)) throw new Error('Invalid registry'); entries = registry.entries; render(); }).catch(() => { count.textContent = 'Catalog unavailable'; status.textContent = 'Could not load the catalog. Serve this folder over HTTP and try again.'; });
}
