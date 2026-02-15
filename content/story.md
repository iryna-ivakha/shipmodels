---
layout: story.njk
hero_image: https://placehold.co/800x400
en:
  title: The Story
  content: |
    This is the story of the model builder...
    ## Early Life
    Born in...
uk:
  title: Історія
  content: |
    Це історія про майстра-моделіста...
    ## Ранні роки
    Народився в...
pagination:
  data: i18n.languages
  size: 1
  alias: langCode
  resolve: values
eleventyComputed:
  locale: "{{ langCode.code }}"
  title: "{{ (en if langCode.code == 'en' else uk).title }}"
permalink: "/{{ langCode.code }}/story/"
---
