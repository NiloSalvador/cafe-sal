// Aquí se revisa lo que está escrito en src/data antes de publicar.
// Si un precio no es un número, la publicación se detiene y la página anterior sigue en línea.
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

// Numera los productos para que salgan en el mismo orden en que están escritos: 01 Café pasado, 02 Capuchino...
const enOrden = (texto: string) =>
	parse(texto).map((producto: { nombre: string }, i: number) => ({
		id: `${String(i + 1).padStart(2, '0')} ${producto.nombre}`,
		...producto,
	}));

const carta = defineCollection({
	loader: file('src/data/carta.yaml', { parser: enOrden }),
	schema: z.object({
		nombre: z.string(),
		detalle: z.string(),
		precio: z
			.number({ error: 'El precio lleva solo el número, con punto para los céntimos. Ejemplo: 5.50' })
			.positive('El precio tiene que ser mayor que cero'),
	}),
});

const cafe = defineCollection({
	loader: file('src/data/cafe.yaml'),
	schema: z.object({
		nombre: z.string(),
		lema: z.string(),
		lugar: z.string(),
		horario: z.string(),
		whatsapp: z.coerce.string(),
		hecho_por: z.string(),
	}),
});

export const collections = { carta, cafe };
