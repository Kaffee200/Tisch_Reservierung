/* Typ Product anlegen und exportieren
https://fakestoreapi.com/products
Nutzt https://hoppscotch.io/ und  https://app.quicktype.io/
*/

import * as z from 'zod';

export const RatingSchema = z.object({
	rate: z.number(),
	count: z.number(),
});
export type Rating = z.infer<typeof RatingSchema>;

export const ProductSchema = z.object({
	id: z.number(),
	title: z.string(),
	price: z.number(),
	description: z.string(),
	category: z.string(),
	image: z.string(),
	rating: RatingSchema,
});
export type Product = z.infer<typeof ProductSchema>;

export const ProductsSchema = z.array(ProductSchema);

export const CategoriesSchema = z.array(z.string());
