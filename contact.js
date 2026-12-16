/*
 * Schreibt Telefonnummer und E-Mail-Adresse in die Seite. Sie stehen verschleiert im Attribut data-contact,
 * damit einfache Adresssammler sie im Quelltext nicht lesen können. Das ist keine echte Verschlüsselung.
 * Neuen Wert kodieren: [...text].map((c, i) => (c.charCodeAt(0) ^ 43) + i).join(' ')
 *
 * <span data-contact="…">  Text wird eingesetzt
 * <a data-contact="…">     Link wird gesetzt (data-query: Anhang an mailto:), Text nur, wenn der Link leer ist
 */
for (const element of document.querySelectorAll('[data-contact]')) {
  const text = element.dataset.contact.split(' ').map((n, i) => String.fromCharCode((n - i) ^ 43)).join('');
  if (element.tagName === 'A') element.href = `mailto:${text}${element.dataset.query ?? ''}`;
  if (!element.children.length) element.textContent = text;
}
