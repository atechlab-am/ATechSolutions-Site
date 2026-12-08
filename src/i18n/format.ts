import type { Locale } from './routes';

/** The one place prices are formatted: French puts a non-breaking space between the digit groups and before the dollar sign, English puts the dollar sign first with commas. */
export function formatPrice(amount: number, locale: Locale): string {
  const digits = String(Math.round(amount));
  if (locale === 'fr') return `${digits.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')}\u00a0$`;
  return `$${digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

/** Replace {key} markers in a copy string. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? ''));
}

/** Colon with the right spacing: non-breaking space before it in French. */
export function colon(locale: Locale): string {
  return locale === 'fr' ? '\u00a0: ' : ': ';
}

/** Duration range: "1 h à 2 h" in French (non-breaking spaces), "1 to 2 hours" in English. */
export function formatHoursRange(range: { min: number; max: number }, locale: Locale): string {
  return locale === 'fr' ? `${range.min}\u00a0h à ${range.max}\u00a0h` : `${range.min} to ${range.max} hours`;
}
