// Custom Elements registrieren sich automatisch beim Import
import 'crimson-styleguide'

// Datums-Formatierung mit nativer Intl API (ersetzt moment.js)
function formatDates() {
  const formatter = new Intl.DateTimeFormat('de-DE', {
    day: '2-digit', month: '2-digit', year: 'numeric'
  })

  for (const el of document.querySelectorAll('[data-time]')) {
    const date = new Date(el.getAttribute('data-time'))
    el.textContent = formatter.format(date)
    el.setAttribute('title', date.toISOString())
  }
}

// Initial + nach PJAX-Navigation
document.addEventListener('DOMContentLoaded', formatDates)
document.addEventListener('pjax:success', formatDates)
