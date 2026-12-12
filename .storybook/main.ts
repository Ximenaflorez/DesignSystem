import { defineMain } from '@storybook/react-vite/node';
import { mergeConfig } from 'vite';

export default defineMain({
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/react-vite",
  async viteFinal(config) {
    const repo = process.env.GITHUB_REPOSITORY;
    const base = repo ? `/${repo.split('/')[1]}/` : '/';
    return mergeConfig(config, { base });
  },
  "storySorts": [
    {
      "order": [
        "Guidelines",
        [
          "Manual de marca",
          "Voz y tono",
          "Accesibilidad",
          "Patrones y composición"
        ],
        "Foundations",
        [
          "Escala",
          "Forma",
          "Sombras",
          "Tipografía",
          "Color",
          "Iconos"
        ],
        "Inventario",
        "Layout",
        "Acciones",
        "Formularios",
        "Feedback",
        "Navegación",
        "Superposiciones",
        "Contenido"
      ]
    }
  ]
});