// Import tokens directly from foundations (compiled)
// The compiled JS uses ES modules, so we use require with the .js files directly
const colorsModule = require('./dist/foundations/colors.js');
const typographyModule = require('./dist/foundations/typography.js');
const spacingModule = require('./dist/foundations/spacing.js');
const shadowsModule = require('./dist/foundations/shadows.js');
const borderRadiusModule = require('./dist/foundations/borderRadius.js');
const breakpointsModule = require('./dist/foundations/breakpoints.js');

const colors = colorsModule.colors;
const typography = typographyModule.typography;
const spacing = spacingModule.spacing;
const spacingSemantic = spacingModule.spacingSemantic;
const shadows = shadowsModule.shadows;
const borderRadius = borderRadiusModule.borderRadius;
const breakpoints = breakpointsModule.breakpoints;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        secondary: colors.secondary,
        success: colors.success,
        warning: colors.warning,
        error: colors.error,
        info: colors.info,
        neutral: colors.neutral,
      },
      fontFamily: {
        sans: typography.fontFamily.sans.split(', '),
        mono: typography.fontFamily.mono.split(', '),
      },
      fontSize: {
        xs: typography.fontSize.xs,
        sm: typography.fontSize.sm,
        base: typography.fontSize.base,
        lg: typography.fontSize.lg,
        xl: typography.fontSize.xl,
        '2xl': typography.fontSize['2xl'],
        '3xl': typography.fontSize['3xl'],
        '4xl': typography.fontSize['4xl'],
        '5xl': typography.fontSize['5xl'],
        '6xl': typography.fontSize['6xl'],
        '7xl': typography.fontSize['7xl'],
        '8xl': typography.fontSize['8xl'],
        '9xl': typography.fontSize['9xl'],
      },
      fontWeight: {
        regular: typography.fontWeight.regular,
        medium: typography.fontWeight.medium,
        semibold: typography.fontWeight.semibold,
        bold: typography.fontWeight.bold,
      },
      spacing: {
        ...spacing,
        ...spacingSemantic,
      },
      boxShadow: {
        sm: shadows.light.sm,
        DEFAULT: shadows.light.DEFAULT,
        md: shadows.light.md,
        lg: shadows.light.lg,
        xl: shadows.light.xl,
        '2xl': shadows.light['2xl'],
        inner: shadows.light.inner,
      },
      borderRadius: {
        ...borderRadius,
      },
      screens: {
        xs: breakpoints.xs,
        sm: breakpoints.sm,
        md: breakpoints.md,
        lg: breakpoints.lg,
        xl: breakpoints.xl,
        '2xl': breakpoints['2xl'],
        '3xl': breakpoints['3xl'],
      },
      // Restore default maxWidth values that get overridden by spacingSemantic
      // The spacingSemantic tokens (xs, sm, md, lg, xl, etc.) conflict with Tailwind's
      // default maxWidth values. We need to explicitly set maxWidth to preserve them.
      maxWidth: {
        xs: '20rem',     // 320px
        sm: '24rem',     // 384px
        md: '28rem',     // 448px
        lg: '32rem',     // 512px
        xl: '36rem',     // 576px
        '2xl': '42rem',  // 672px
        '3xl': '48rem',  // 768px
        '4xl': '56rem',  // 896px
        '5xl': '64rem',  // 1024px
        '6xl': '72rem',  // 1152px
        '7xl': '80rem',  // 1280px
        full: '100%',
        min: 'min-content',
        max: 'max-content',
        fit: 'fit-content',
        prose: '65ch',
        screen: '100vw',
      },
    },
  },
  plugins: [],
  darkMode: 'class',
};

