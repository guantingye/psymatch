// src/styles/design-tokens.js

export const tokens = {
    // 顏色系統
    colors: {
      primary: {
        DEFAULT: '#8E7AB5',
        light: '#CBBBDC',
        lighter: '#E8E0F0',
        dark: '#6B5A8E'
      },
      surface: {
        DEFAULT: '#F6F3F8',
        white: '#FFFFFF',
        gray: '#F9FAFB'
      },
      text: {
        main: '#2B2B2B',
        secondary: '#6B7280',
        disabled: '#9CA3AF',
        inverse: '#FFFFFF'
      },
      status: {
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        info: '#3B82F6'
      },
      border: {
        DEFAULT: '#E5E7EB',
        focus: '#8E7AB5',
        error: '#EF4444'
      }
    },
  
    // 間距系統
    spacing: {
      xs: '0.25rem',    // 4px
      sm: '0.5rem',     // 8px
      md: '1rem',       // 16px
      lg: '1.5rem',     // 24px
      xl: '2rem',       // 32px
      '2xl': '3rem',    // 48px
      '3xl': '4rem'     // 64px
    },
  
    // 字級系統
    typography: {
      size: {
        xs: '0.75rem',    // 12px
        sm: '0.875rem',   // 14px
        base: '1rem',     // 16px
        lg: '1.125rem',   // 18px
        xl: '1.25rem',    // 20px
        '2xl': '1.5rem',  // 24px
        '3xl': '1.875rem',// 30px
        '4xl': '2.25rem'  // 36px
      },
      weight: {
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700
      }
    },
  
    // 陰影系統
    shadows: {
      sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      card: '0 6px 24px rgba(0, 0, 0, 0.06)',
      focus: '0 0 0 3px rgba(142, 122, 181, 0.3)'
    },
  
    // 圓角系統
    radius: {
      sm: '0.375rem',   // 6px
      DEFAULT: '0.5rem',// 8px
      md: '0.75rem',    // 12px
      lg: '1rem',       // 16px
      xl: '1.25rem',    // 20px
      full: '9999px'
    },
  
    // 動畫時長
    transition: {
      fast: '150ms',
      base: '200ms',
      slow: '300ms'
    },
  
    // 斷點
    breakpoints: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px'
    }
  };