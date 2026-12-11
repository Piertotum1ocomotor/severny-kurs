(() => {
  const params = new URLSearchParams(location.search);
  const updateLinks = () => {
    for (const link of document.querySelectorAll('.showcase a')) {
      link.search = location.search;
      link.hash = location.hash;
    }
  };
  updateLinks();
  addEventListener('hashchange', updateLinks);
  const search = document.querySelector('.search-form');
  if (search) {
    const filters = [...document.querySelectorAll('.filters a')];
    const categoryOf = link => new URL(link.href).searchParams.get('category') || '';
    const selected = filters.find(link => categoryOf(link) === params.get('category')) || filters[0];
    const category = categoryOf(selected);
    const query = (params.get('q') || '').trim().slice(0, 80);
    search.elements.q.value = query;
    if (category) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = 'category';
      input.value = category;
      search.append(input);
    }
    for (const link of filters) {
      if (selected === link) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
      if (query) {
        const url = new URL(link.href);
        url.searchParams.set('q', query);
        link.href = url.href;
      }
    }
    const normal = str => str.toLocaleLowerCase('ru').replace(/\s+/g, ' ');
    const grid = document.querySelector('.product-grid');
    let count = 0;
    for (const card of grid.querySelectorAll('article')) {
      const label = card.querySelector('.card-meta').textContent;
      const text = card.innerText + ' ' + card.querySelector('a').pathname.split('/').at(-2);
      card.hidden = (category && normal(label) !== normal(selected.textContent)) || !normal(text).includes(normal(query));
      if (!card.hidden) count++;
    }
    grid.hidden = !count;
    document.querySelector('.empty-state').hidden = count > 0;
    document.querySelector('.results-count').textContent = 'Найдено позиций: ' + count;
  }
  const form = document.querySelector('.request-box form');
  if (form) {
    form.elements.topic.value = (params.get('topic') || '').slice(0, 150);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const fields = ['Имя', 'Организация', 'Электронная почта', 'Телефон', 'Тема', 'Задача'];
      const draft = ['name','company','email','phone','topic','message']
        .map((key, i) => fields[i] + ': ' + form.elements[key].value).join('\r\n');
      const file = document.createElement('a');
      file.href = URL.createObjectURL(new Blob(['\ufeff', draft], { type: 'text/plain;charset=utf-8' }));
      file.download = 'Заявка.txt';
      file.click();
      setTimeout(() => URL.revokeObjectURL(file.href), 30000);
    });
    form.querySelector('button').disabled = false;
  }
})();
