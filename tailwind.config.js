/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Category colors
        category: {
          groceries: '#10b981', // green-500
          transport: '#3b82f6', // blue-500
          dining: '#f97316', // orange-500
          subscriptions: '#a855f7', // purple-500
          fitness: '#ef4444', // red-500
          shopping: '#ec4899', // pink-500
          pharmacy: '#14b8a6', // teal-500
          entertainment: '#6366f1', // indigo-500
          other_services: '#6b7280', // gray-500
          uncategorized: '#94a3b8', // slate-400
        },
      },
    },
  },
  plugins: [],
}
