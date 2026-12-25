import { defineMarkdocConfig, component } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
  tags: {
    banner: {
      render: component('./src/components/Banner.astro'),
      attributes: {
        title: { type: String, required: true },
        text: { type: String },
        button: { type: String, required: true },
        href: { type: String, required: true },
      },
    },
  },
});
