# Rubén Escolar · Abogado — Landing Page

Landing page de una sola página para el estudio jurídico de Rubén Escolar.
Diseño sobrio y premium: crema, azul marino y dorado, con tipografías
Playfair Display (títulos) e Inter (textos).

## Stack

- [React 18](https://react.dev/) con componentes funcionales y Hooks
- [Vite](https://vitejs.dev/) como bundler
- [Tailwind CSS 3](https://tailwindcss.com/) (paleta configurada en `tailwind.config.js`)
- Animaciones de fade-in al hacer scroll con Intersection Observer (sin librerías)

## Estructura

```
src/
├── App.jsx                  # Composición de la página + estado del modal
├── main.jsx                 # Punto de entrada
├── index.css                # Tailwind + scroll suave
├── lib/
│   └── contact.js           # Email, WhatsApp y armado de enlaces
└── components/
    ├── Navbar.jsx           # Nav fija con menú hamburguesa
    ├── Hero.jsx             # Portada con llamados a la acción
    ├── Stats.jsx            # Franja de métricas
    ├── Areas.jsx            # Áreas de práctica (grid 2x2)
    ├── Estudio.jsx          # Historia + testimonio
    ├── Perfil.jsx           # Tarjeta del abogado
    ├── CTA.jsx              # Llamado a la acción final
    ├── Footer.jsx           # Pie de página
    ├── ConsultaModal.jsx    # Formulario de consulta (email / WhatsApp)
    └── Reveal.jsx           # Wrapper de fade-in con Intersection Observer
```

## Desarrollo

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run build    # build de producción en /dist
npm run preview  # previsualizar el build
```

## Deploy en Vercel

El proyecto es detectado automáticamente por Vercel como app de Vite:

1. Importá el repositorio en [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Vite** (build `npm run build`, output `dist`).
3. Deploy — no requiere variables de entorno.

## Contacto configurado

- **WhatsApp** (canal principal): el formulario del modal arma el mensaje con los datos cargados y lo envía al `+54 9 11 5669 8880`. Es el único canal que llega siempre, sin depender de que el visitante tenga un cliente de correo configurado.
- **Email** (alternativa secundaria): debajo del formulario hay un link directo a `dr_escolar@yahoo.com.ar` (vía `mailto:`). Como todo `mailto:`, solo abre un borrador en el cliente de correo del visitante — si no tiene uno configurado, no pasa nada. Por eso no es el canal principal.

Ambos valores se editan en un solo lugar: `src/lib/contact.js`.
