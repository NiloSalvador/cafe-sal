// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub dice aquí de quién es el repositorio y cómo se llama, por ejemplo "ana-torres/cafe-alto-mayo-astro".
// Con esos dos datos se arma sola la dirección de tu página. No tienes que cambiar nada en este archivo.
const [usuario, repositorio] = (process.env.GITHUB_REPOSITORY ?? '/').split('/');

export default defineConfig({
	site: usuario ? `https://${usuario.toLowerCase()}.github.io` : undefined,
	base: repositorio ? `/${repositorio}` : '/',
	vite: { plugins: [tailwindcss()] },
});
