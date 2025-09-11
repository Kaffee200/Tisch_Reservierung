import { z } from 'zod';

export const reservationSchema = z.object({
	tableId: z.string().min(1, 'Tisch-ID fehlt'),
	restaurantId: z.string().regex(/^c[a-z0-9]{24}$/, 'Ungültige Restaurant-ID'),
	start: z.string().refine((val) => !isNaN(Date.parse(val)), {
		message: 'Ungültiges Startdatum',
	}),
	end: z.string().refine((val) => !isNaN(Date.parse(val)), {
		message: 'Ungültiges Enddatum',
	}),
	partySize: z.number().min(1, 'Mindestens eine Person erforderlich'),
	name: z.string().min(1, 'Name darf nicht leer sein'),
	email: z.string().email('Ungültige E-Mail-Adresse'),
});
