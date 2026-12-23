# Café Alto Mayo

La página del Café Alto Mayo, hecha con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com).
Es la plantilla del curso Gestión y Administración Web | Animación de Gráficos del IESTP "John A. Mackay", en Rioja, Perú.

Todo se puede hacer desde el navegador, sin instalar programas.

## Haz tu copia y publícala

1. Pulsa **Use this template** y después **Create a new repository**.
2. Escribe un nombre para tu repositorio, déjalo en **Public** y pulsa **Create repository**.
3. En tu copia entra a **Settings > Pages**. En **Source** elige **GitHub Actions**.
4. Cambia un precio, como se explica abajo. Ese primer cambio publica tu página.
5. Mira cómo avanza en la pestaña **Actions**. Cuando salga el visto verde, tu página está en
   `https://tu-usuario.github.io/nombre-de-tu-repositorio/`.

## Qué archivo se cambia

| Quiero cambiar | Archivo |
| --- | --- |
| Un producto o su precio | `src/data/carta.yaml` |
| El nombre, el horario, el WhatsApp o quién hizo la página | `src/data/cafe.yaml` |
| Los colores, la letra o la animación del vapor | `src/styles/global.css` |
| El logo | `src/components/Logo.astro` |
| El orden de la página | `src/pages/index.astro` |

Abre el archivo, pulsa el lápiz, haz el cambio y pulsa **Commit changes**. La página se actualiza sola en uno o dos minutos.

## Si algo sale mal

- **Sale una X roja en Actions.** La página anterior sigue publicada. Abre la X, lee el mensaje, corrige el archivo y guarda otra vez.
- **El precio no cambia.** Espera el visto verde y recarga con Ctrl + F5.
- **La X sale en el paso "publicar".** Revisa el paso 3 y vuelve a guardar un cambio.

## En tu computadora (opcional)

Necesitas [Node](https://nodejs.org) 22.23.4 o superior.

```
npm install
npm run dev
```
