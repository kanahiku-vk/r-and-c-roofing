import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { massicPlugin } from '@massic/sections/sanity';

import { schemaTypes } from './schemas';
import { structure } from './structure';

export default defineConfig({
  name: 'rc-roofing',
  title: 'R&C Roofing Massic Pilot',

  // Fill in your Project ID and dataset after creating the project on sanity.io
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '',
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',

  plugins: [
    massicPlugin(),
    structureTool({ structure }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});
