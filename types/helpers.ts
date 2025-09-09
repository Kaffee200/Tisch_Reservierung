import * as z from 'zod';

/* Mit dieser sehr nützlichen Hilfsfunktion kann man beliebige Bedingungen
  prüfen. Wenn die Prüfung false ergibt, wird ein Fehler geworfen. */
export function assert(condition: unknown, message = ''): asserts condition {
	if (condition === false) {
		throw new Error(message);
	}
}

/* https://www.totaltypescript.com/concepts/the-prettify-helper */
export type Prettify<T> = {
	[K in keyof T]: T[K];
} & {};

// Schema für eine positive Integer-Zahl mit dem Versuch, einen String zu konvertieren
export const IntegerIdSchema = z.coerce.number().int().positive();
