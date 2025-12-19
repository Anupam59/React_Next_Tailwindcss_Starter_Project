/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      // bg-muted, text-primary,
      colors: {
        primary: '#2563eb',
        secondary: '#f97316',

        background: '#ffffff',
        muted: '#f3f4f6',

        textPrimary: '#111827',
        textSecondary: '#6b7280',

        borderLight: '#e5e7eb',
        borderDark: '#d1d5db',

        success: '#16a34a',
        danger: '#dc2626',
        warning: '#facc15',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: '12px',   // small label
        sm: '14px',   // helper text
        base: '16px', // normal text
        lg: '18px',   // product title
        xl: '20px',   // section title
        '2xl': '24px',// page heading
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semiBold: '600',
        bold: '700',
      },
      //mt-10 mb-12, px-4 py-2
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        8: '32px',
        10: '40px',
        12: '48px',
      },
      //border, border-2
      borderWidth: {
        DEFAULT: '1px',
        2: '2px',
        4: '4px',
      },
      //rounded-lg, rounded, rounded-full
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        lg: '12px',
        full: '9999px', // for circle / pill
      },
    },
  },
  plugins: [],
}
