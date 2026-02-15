---
layout: models.njk
pagination:
  data: i18n.languages
  size: 1
  alias: langCode
  resolve: values
eleventyComputed:
  locale: "{{ langCode.code }}"
  title: "{{ (en if langCode.code == 'en' else uk).title }}"
en:
  title: Ship Models Gallery
uk:
  title: Галерея моделей кораблів
permalink: "/{{ langCode.code }}/models/"
---
