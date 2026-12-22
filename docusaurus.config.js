// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'ACE UGANDA HPC Wiki',
  tagline: 'High Performance Computing at the African Centre of Excellence in Bioinformatics and Data Intensive Sciences',
  favicon: 'https://ace.ac.ug/wp-content/uploads/2022/04/cropped-android-chrome-512x512-2.png',

  // Set the production url of your site here
  url: 'https://ace-bioinformatics.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/ace-ug-hpc-wiki/',

  // GitHub pages deployment config.
  organizationName: 'ace-bioinformatics',
  projectName: 'ace-hpc-wiki',

  customFields: {
    USE_SSH: true,
  },

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Load Google Fonts for the homepage component
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap',
      },
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    localeConfigs: {
      en: {
        htmlLang: 'en-GB',
      },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/ace-bioinformatics/ace-hpc-wiki/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/ace-social-card.jpg',
      navbar: {
        title: 'ACE UGANDA HPC WIKI',
        logo: {
          alt: 'ACE logo',
          src: 'img/ace.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Wiki',
          },
          {
            href: 'https://github.com/ace-bioinformatics/ace-hpc-wiki',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Get Started',
                to: '/docs/intro',
              },
            ],
          },
          {
            title: 'Quick Links',
            items: [
              {
                label: 'ACE Website',
                href: 'https://ace.ac.ug',
              },
              {
                label: 'NIAID/NIH',
                href: 'https://www.niaid.nih.gov/research/african-centers-excellence',
              },
              {
                label: 'X',
                href: 'https://x.com/AceUganda?t=xKzAByMBVx5YtuP29hT95A&s=08',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/ace-bioinformatics',
              },
            ],
          },
        ],
        copyright: `<p style="max-width: 900px; margin: 0 auto 1rem; font-size: 0.85rem;">Development of this wiki was supported by the Fogarty International Center of the National Institutes of Health under award number G11TW013072. The content is solely the responsibility of the authors and does not necessarily represent the official views of the National Institutes of Health.</p>Copyright © ${new Date().getFullYear()} ACE WIKI, ACE - Uganda.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;