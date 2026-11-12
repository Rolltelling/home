import { config, fields, collection, singleton } from '@keystatic/core';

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
        }),
      },
    }),
  },
});
