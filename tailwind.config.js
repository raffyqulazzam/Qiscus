/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
            },
            colors: {
                primary: {
                    50: '#f0f4ff',
                    100: '#dbe4ff',
                    200: '#bac8ff',
                    300: '#91a7ff',
                    400: '#748ffc',
                    500: '#5c7cfa',
                    600: '#4c6ef5',
                    700: '#4263eb',
                    800: '#3b5bdb',
                    900: '#364fc7',
                },
                chat: {
                    bg: '#0f172a',
                    sidebar: '#1e293b',
                    header: '#1e293b',
                    input: '#1e293b',
                    mine: '#4c6ef5',
                    theirs: '#334155',
                    hover: '#2d3a4f',
                },
            },
        },
    },
    plugins: [],
}
