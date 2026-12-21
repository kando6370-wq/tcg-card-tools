const DATA_PATHS = { dimensions: 'data/card-dimensions.json', accessories: 'data/accessories.json' };
const state = { dimensions: [], accessories: [] };
const $ = (selector) => document.querySelector(selector);
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const number = (value, digits = 1) => Number(value).toFixed(digits).replace(/\.0+$/, '');
const mmToIn = (value) => value / 25.4;
const inToMm = (value) => value * 25.4;
function dimensionText(record, unit = 'mm') { return unit === 'in' ? `${number(record.widthIn, 2)} × ${number(record.heightIn, 2)} in` : `${number(record.widthMm)} × ${number(record.heightMm)} mm`; }
function sourceLinks(record) { return (record.sources ?? []).map((source) => `<a href="${esc(source.url)}" target="_blank" rel="noreferrer">${esc(source.label)}</a>`).join(', '); }
function verificationBadge(value) { const label = value === 'manual-reviewed' ? 'Manual reviewed' : 'Reference'; return `<span class="badge ${value === 'reference' ? 'reference' : ''}">${label}</span>`; }
function getMeasuredDimensions(prefix, unit) { const width = Number($(`#${prefix}-width`)?.value); const height = Number($(`#${prefix}-height`)?.value); if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return null; return unit === 'in' ? { width: inToMm(width), height: inToMm(height) } : { width, height }; }
function closeEnough(record, measured, tolerance) { return Boolean(measured) && Math.abs(record.widthMm - measured.width) <= tolerance && Math.abs(record.heightMm - measured.height) <= tolerance; }
function renderSizes() {
  const searchInput = $('#size-search'); const table = $('#size-table'); const status = $('#size-status');
  if (!searchInput || !table || !status) return;
  const unit = $('#dimension-unit')?.value ?? 'mm'; const tolerance = Math.max(0, Number($('#dimension-tolerance')?.value) || 2); const measured = getMeasuredDimensions('measured', unit);
  const search = searchInput.value.trim().toLowerCase();
  const rows = state.dimensions.filter((record) => { const haystack = [record.label, ...(record.games ?? []), record.notes].join(' ').toLowerCase(); return !search || haystack.includes(search); });
  table.querySelector('tbody').innerHTML = rows.map((record) => { const match = closeEnough(record, measured, tolerance); return `<tr class="${match ? 'match' : ''}"><td><span class="metric">${esc(record.label)}</span><span class="subtle">${esc(record.notes)}</span></td><td>${(record.games ?? []).map(esc).join('<br>')}</td><td><span class="metric">${dimensionText(record, unit)}</span><span class="subtle">${number(record.widthMm)} × ${number(record.heightMm)} mm</span></td><td>${esc(record.sleeveClass)}</td><td>${verificationBadge(record.verification)}<span class="subtle">${sourceLinks(record)}</span></td></tr>`; }).join('') || '<tr><td colspan="5">No reference matched your search. Try a broader category or clear the search field.</td></tr>';
  const matchCount = rows.filter((record) => closeEnough(record, measured, tolerance)).length; const message = measured ? `${matchCount} close match(es) within ${number(tolerance)} mm.` : `${rows.length} reference record(s) shown.`;
  status.innerHTML = `<strong>${message}</strong> ${measured ? 'A match is a starting point; verify the exact card and accessory.' : 'Enter measured width and height to highlight close matches.'}`;
}
function renderSleeves() {
  const cards = $('#sleeve-cards');
  if (!cards) return;
  const measured = getMeasuredDimensions('sleeve', 'mm'); const sleeves = state.accessories.filter((record) => record.kind === 'sleeve');
  cards.innerHTML = sleeves.map((record) => { const match = measured && measured.width <= record.fitWidthMm && measured.height <= record.fitHeightMm; return `<article class="info-card"><h3>${esc(record.label)}</h3><div class="card-data"><span class="badge ${match ? '' : 'reference'}">${match ? 'Fits measured size' : 'Check exact product'}</span><span class="subtle">Reference fit: ${number(record.fitWidthMm)} × ${number(record.fitHeightMm)} mm</span></div><p>${esc(record.notes)}</p><p class="source"><a href="${esc(record.sources[0].url)}" target="_blank" rel="noreferrer">${esc(record.sources[0].label)} ↗</a></p></article>`; }).join('');
  const status = $('#sleeve-status'); if (status) status.innerHTML = measured ? '<strong>Measured size entered.</strong> Results that can contain both dimensions are highlighted.' : 'Enter measured dimensions to narrow the list. The tool does not add a hidden clearance assumption.';
}
function renderToploaders() {
  const cards = $('#toploader-cards');
  if (!cards) return;
  const selectedCard = $('#toploader-card')?.value ?? ''; const thicknessValue = Number($('#toploader-thickness')?.value); const hasThickness = Number.isFinite(thicknessValue) && thicknessValue > 0;
  const topLoaders = state.accessories.filter((record) => record.kind === 'toploader' && (!selectedCard || record.fitsCardIds.includes(selectedCard)) && (!hasThickness || thicknessValue <= record.maxThicknessPt));
  cards.innerHTML = topLoaders.map((record) => `<article class="info-card"><h3>${esc(record.label)}</h3><div class="card-data"><span class="badge">Up to ${number(record.maxThicknessPt, 0)} pt</span><span class="subtle">Outer reference: ${number(record.outerWidthIn, 2)} × ${number(record.outerHeightIn, 2)} in</span></div><p>${esc(record.notes)}</p><p class="source"><a href="${esc(record.sources[0].url)}" target="_blank" rel="noreferrer">${esc(record.sources[0].label)} ↗</a></p></article>`).join('') || '<article class="info-card"><h3>No eligible reference</h3><p>Increase the available thickness or remove the category filter. If the card is unusual, verify the holder manufacturer directly.</p></article>';
  const status = $('#toploader-status'); if (!status) return;
  status.innerHTML = hasThickness ? `<strong>${topLoaders.length} reference result(s).</strong> A thickness above the listed limit is excluded; a result still needs packaging-level verification.` : '<strong>Thickness is not entered.</strong> Results remain reference categories only. Measure the card and sleeve stack before buying.';
}
function fillCardFilter() { const select = $('#toploader-card'); if (!select) return; select.insertAdjacentHTML('beforeend', state.dimensions.map((record) => `<option value="${esc(record.id)}">${esc(record.label)}</option>`).join('')); }
function bindEvents() {
  const onInput = (selectors, handler) => selectors.forEach((selector) => { const element = $(selector); if (element) element.addEventListener('input', handler); });
  onInput(['#size-search', '#measured-width', '#measured-height', '#dimension-unit', '#dimension-tolerance'], renderSizes);
  onInput(['#sleeve-width', '#sleeve-height'], renderSleeves);
  onInput(['#toploader-card', '#toploader-thickness'], renderToploaders);
}
async function load() {
  try {
    const [dimensions, accessories] = await Promise.all(Object.values(DATA_PATHS).map((path) => fetch(path).then((response) => { if (!response.ok) throw new Error(`Could not load ${path}`); return response.json(); })));
    state.dimensions = dimensions.records ?? []; state.accessories = accessories.records ?? [];
    fillCardFilter(); bindEvents(); renderSizes(); renderSleeves(); renderToploaders();
  } catch (error) {
    console.error(error);
    ['#size-status', '#sleeve-status', '#toploader-status'].forEach((selector) => { const element = $(selector); if (element) element.textContent = 'Reference data could not be loaded. Use the JSON download links or run the site through a local HTTP server.'; });
  }
}
load();