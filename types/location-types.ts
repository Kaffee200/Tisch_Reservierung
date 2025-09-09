import * as z from 'zod';

export type CimdataLocation = {
	title: string;
	latLng: LatLng;
	distance?: number;
};

// https://www.timeanddate.de/geographie/laengengrad-breitengrad
export const LatLngSchema = z.object({
	lat: z.coerce.number().min(-90).max(90),
	lng: z.coerce.number().min(-180).max(180),
});

export type LatLng = z.infer<typeof LatLngSchema>;

export const SuggestionSchema = z.object({
	country_code: z.string(),
	zipcode: z.string(),
	place: z.string(),
	state: z.string(),
	state_code: z.string(),
	province: z.string(),
	province_code: z.string(),
	community: z.string(),
	community_code: z.string(),
	latitude: z.string(),
	longitude: z.string(),
});

export type Suggestion = z.infer<typeof SuggestionSchema>;
