// ── DOM references ──
const input      = document.getElementById('taskInput');
const addBtn     = document.getElementById('addBtn');
const list       = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const counter    = document.getElementById('counter');

// Auto-incrementing ID for each new task
let idSeq = 2;

// ── Update the counter label and toggle empty state ──
function updateCounter() {
  const total = list.querySelectorAll('.task-item').length;
  const done  = list.querySelectorAll('.task-item.done').length;

  counter.textContent =
    total + ' task' + (total !== 1 ? 's' : '') + ' · ' + done + ' done';

  emptyState.style.display = total === 0 ? 'block' : 'none';
}

// ── Wire up checkbox toggle and delete for a <li> ──
function attachItemEvents(li) {
  const cb  = li.querySelector('.checkbox');
  const del = li.querySelector('.delete-btn');

  // Toggle done state
  cb.addEventListener('click', () => {
    li.classList.toggle('done');
    cb.setAttribute('aria-checked', li.classList.contains('done'));
    updateCounter();
  });

  // Keyboard accessibility for checkbox (Enter / Space)
  cb.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      cb.click();
    }
  });

  // Fade out then remove the item from the DOM
  del.addEventListener('click', () => {
    li.style.transition = 'opacity 0.18s, transform 0.18s';
    li.style.opacity    = '0';
    li.style.transform  = 'scale(0.95)';
    setTimeout(() => {
      li.remove();
      updateCounter();
    }, 180);
  });
}

// ── Create and append a new <li> via DOM manipulation ──
function addTask() {
  const text = input.value.trim();

  // Flash the input red if empty
  if (!text) {
    input.classList.add('error');
    setTimeout(() => input.classList.remove('error'), 600);
    input.focus();
    return;
  }

  // Build the new list item element
  const li       = document.createElement('li');
  li.className   = 'task-item';
  li.dataset.id  = idSeq++;

  // Sanitize user text to prevent XSS
  const safeText = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  li.innerHTML = `
    <div class="checkbox" role="checkbox" aria-checked="false" tabindex="0" aria-label="Mark done">
      <span class="checkbox-tick">✓</span>
    </div>
    <span class="task-text">${safeText}</span>
    <button class="delete-btn" aria-label="Delete task">
      <i class="ti ti-trash"></i>
    </button>`;

  // Append to the <ul>
  list.appendChild(li);
  attachItemEvents(li);

  // Reset input and update UI
  input.value = '';
  input.focus();
  updateCounter();
}

// ── Event listeners ──
addBtn.addEventListener('click', addTask);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// ── Initialise pre-rendered items ──
list.querySelectorAll('.task-item').forEach(attachItemEvents);
updateCounter(); 