import { defineMassicConfig } from '@massic/sections/core';

export default defineMassicConfig({
  sanity: {
    projectId: process.env.SANITY_PROJECT_ID ?? '',
    dataset: process.env.SANITY_DATASET || 'production',
  },
  documents: { blogBody: 'massicBody' },
  isReservedPath: (path) => !path.startsWith('/massic-pilot/'),
  render: {
    classes: { button: 'btn-primary', buttonSecondary: 'btn-secondary' },
  },
});
