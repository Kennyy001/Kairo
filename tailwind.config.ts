import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { blood: '#b51224', ink: '#080809', steel: '#c7c7cc' }, boxShadow: { crimson: '0 0 35px rgba(181,18,36,.22)' } } }, plugins: [] };
export default config;
