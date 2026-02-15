---
layout: home.njk
pagination:
  data: i18n.languages
  size: 1
  alias: langCode
  resolve: values
eleventyComputed:
  locale: "{{ langCode.code }}"
  title: "{{ (en if langCode.code == 'en' else uk).title }}"
en:
  title: Ship Models Memorial
  description: Dedicated to the art of ship modeling.
  about_summary: "Welcome to the digital memorial of a passionate ship modeler. Here you will find a collection of hand-crafted historic ship modules, each telling a unique story."
uk:
  title: Меморіал Корабельних Моделей
  description: Присвячено мистецтву судномоделювання.
  about_summary: "Ласкаво просимо до цифрового меморіалу пристрасного судномоделіста. Тут ви знайдете колекцію власноруч створених історичних моделей кораблів, кожна з яких розповідає свою унікальну історію."
permalink: "/{{ langCode.code }}/"
---
