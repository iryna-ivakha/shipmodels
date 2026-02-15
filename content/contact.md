---
layout: contact.njk
en:
  title: Contact Us
uk:
  title: Зв'яжіться з нами
pagination:
  data: i18n.languages
  size: 1
  alias: langCode
  resolve: values
eleventyComputed:
  locale: "{{ langCode.code }}"
  title: "{{ (en if langCode.code == 'en' else uk).title }}"
permalink: "/{{ langCode.code }}/contact/"
---
