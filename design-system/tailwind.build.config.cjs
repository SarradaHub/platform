const baseConfig = require('./tailwind.config.cjs');

module.exports = {
  ...baseConfig,
  content: ['./src/**/*.{ts,tsx}'],
};
