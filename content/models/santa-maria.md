---
layout: model.njk
tags: model
images:
  - /assets/img/santa-maria-real.jpg
  - /assets/img/santa-maria-ai-1.jpg
  - /assets/img/santa-maria-ai-2.jpg
  - /assets/img/santa-maria-ai.jpg
  - /assets/img/santa-maria-real-1.jpg
  - /assets/img/santa-maria-real-3.jpg
real_ship_images:
  - https://upload.wikimedia.org/wikipedia/commons/b/b5/Kolumbus-Santa-Maria.jpg
en:
  title: Santa Maria
  year: 2005
  scale: "1:50"
  description: "The **Santa Maria** was the largest of the three ships used by Christopher Columbus in his first voyage across the Atlantic Ocean in 1492."
  story: |
    ### Building Process
    This model was built over the course of 6 months using scratch-built techniques. The hull is plank-on-frame, using cherry and walnut woods.
uk:
  title: Санта-Марія
  year: 2005
  scale: "1:50"
  description: "**Санта-Марія** була найбільшим з трьох кораблів, які Христофор Колумб використовував у своїй першій подорожі через Атлантичний океан у 1492 році."
  story: |
    ### Процес будівництва
    Ця модель була побудована протягом 6 місяців. Корпус виконаний за технологією "дошка на шпангоутах" з використанням вишні та горіха.

pagination:
  data: i18n.languages
  size: 1
  alias: langCode
  resolve: values
  addAllPagesToCollections: true
eleventyComputed:
  locale: "{{ langCode.code }}"
  title: "{{ (en if langCode.code == 'en' else uk).title }}"
permalink: "/{{ langCode.code }}/models/{{ page.fileSlug }}/"
---
