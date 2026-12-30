/**
 * Configuración centralizada de Tailwind CSS para EduEspacios.
 * Unifica los tokens de color pastel, superficies marfil, tipografía Plus Jakarta Sans
 * y escala de espaciado definidos en el sistema de diseño.
 */
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Lienzo marfil y superficies tonalizadas
        surface: '#fbf9f6',
        'surface-container-low': '#f5f3f0',
        'surface-container': '#efeeeb',
        'surface-container-high': '#eae8e5',

        // Tipografía y neutros de alto contraste (WCAG AAA)
        ink: '#0F172A',
        'ink-body': '#1E293B',
        'ink-muted': '#475569',
        'inverse-on-surface': '#f2f0ed',
        outline: '#76777d',
        'outline-variant': '#c6c6cd',

        // Acentos y estados de validación
        primary: '#0F172A',
        secondary: '#4e45d5',
        error: '#ba1a1a',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',

        // Paleta semántica pastel (sincronizada con theme.css)
        'pastel-lila': '#EADBFF',
        'pastel-lila-border': '#C4B5FD',
        'pastel-lila-ink': '#4C1D95',

        'pastel-menta': '#D4F3E6',
        'pastel-menta-border': '#A7F3D0',
        'pastel-menta-ink': '#065F46',
        'pastel-menta-dot': '#10B981',

        'pastel-cielo': '#D9EDFF',
        'pastel-cielo-border': '#BAE6FD',
        'pastel-cielo-ink': '#075985',

        'pastel-melocoton': '#FFEAD8',
        'pastel-melocoton-border': '#FED7AA',
        'pastel-melocoton-ink': '#9A3412',
        'pastel-melocoton-dot': '#F59E0B',

        'pastel-rosa': '#FFDAD6',
        'pastel-rosa-border': '#FBCFE8',
        'pastel-rosa-ink': '#93000A',
        'pastel-rosa-dot': '#BA1A1A'
      },
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.625rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        full: '9999px'
      },
      spacing: {
        'space-xs': '0.25rem',
        'space-sm': '0.5rem',
        'space-md': '1rem',
        'space-lg': '1.5rem',
        margin: '1rem',
        'margin-tablet': '2rem'
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
      },
      fontSize: {
        'headline-lg': ['28px', { lineHeight: '36px', letterSpacing: '-0.015em', fontWeight: '700' }],
        'headline-md': ['22px', { lineHeight: '30px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'headline-sm': ['18px', { lineHeight: '26px', letterSpacing: '-0.005em', fontWeight: '600' }],
        'body-md': ['14px', { lineHeight: '22px', letterSpacing: '0em' }],
        'body-sm': ['13px', { lineHeight: '18px', letterSpacing: '0.005em' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.01em', fontWeight: '600' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.02em', fontWeight: '600' }],
        'label-sm': ['11px', { lineHeight: '14px', letterSpacing: '0.04em', fontWeight: '700' }]
      },
      boxShadow: {
        xs: '0 1px 2px rgba(15, 23, 42, 0.04)',
        soft: '0 4px 16px -2px rgba(15, 23, 42, 0.05), 0 2px 6px -1px rgba(15, 23, 42, 0.02)',
        modal: '0 12px 32px -4px rgba(15, 23, 42, 0.12), 0 4px 12px -2px rgba(15, 23, 42, 0.04)'
      }
    }
  }
};

