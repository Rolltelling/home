import { config, fields, collection, singleton } from '@keystatic/core';
import { block } from '@keystatic/core/content-components';

const banner = block({
  label: 'Baner z linkiem',
  schema: {
    title: fields.text({ label: 'Tytuł', validation: { isRequired: true } }),
    text: fields.text({ label: 'Tekst' }),
    button: fields.text({ label: 'Przycisk', validation: { isRequired: true } }),
    href: fields.text({ label: 'Link', validation: { isRequired: true } }),
  },
});

export default config({
  storage: {
    kind: 'local',
  },
  singletons: {
    faq: singleton({
      label: 'FAQ',
      path: 'src/content/faq/',
      format: { contentField: 'content' },
      schema: {
        content: fields.markdoc({
          label: 'Content',
          options: {
            image: {
              directory: 'src/assets/images/faq',
              publicPath: '../../assets/images/faq/',
            },
          },
        }),
      },
    }),
    tworczosc: singleton({
      label: 'Twórczość',
      path: 'src/content/tworczosc/',
      format: { contentField: 'content' },
      schema: {
        content: fields.markdoc({
          label: 'Content',
          options: {
            image: {
              directory: 'src/assets/images/tworczosc',
              publicPath: '../../assets/images/tworczosc/',
            },
          },
        }),
      },
    }),
    home: singleton({
      label: 'Home',
      path: 'src/content/home/',
      format: { contentField: 'content' },
      schema: {
        content: fields.markdoc({
          label: 'Content',
          options: {
            image: {
              directory: 'src/assets/images/home',
              publicPath: '../../assets/images/home/',
            },
          },
          components: { banner },
        }),
      },
    }),
  },
});
