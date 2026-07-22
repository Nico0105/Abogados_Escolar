/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Paleta de identidad visual del estudio
      colors: {
        crema: '#F8F7F4', // fondo general
        marino: '#152036', // títulos y bloques fuertes
        dorado: '#B08D57', // acento
        grisTexto: '#69707A', // texto de lectura
      },
      fontFamily: {
        // "Playfair Display" para títulos, "Inter" para textos y botones
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
