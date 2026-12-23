const header = document.querySelector('.shapka');
const cards = document.querySelectorAll('section:not(.shapka)');

const panel = document.createElement('div');
panel.className = 'panel';

const search = document.createElement('input');
search.type = 'search';
search.placeholder = 'Пошук сиру...';

panel.append(search);
header.after(panel);

search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();

    cards.forEach(card => {
        card.hidden = !card.textContent.toLowerCase().includes(query);
    });
});

const themeButton = document.createElement('button');
panel.append(themeButton);

function setTheme(light) {
    document.body.classList.toggle('light', light);
    themeButton.textContent = light ? 'Темна тема' : 'Світла тема';
    localStorage.setItem('theme', light ? 'light' : 'dark');
}

themeButton.addEventListener('click', () => {
    setTheme(!document.body.classList.contains('light'));
});

setTheme(localStorage.getItem('theme') === 'light');