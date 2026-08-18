// Selecionando elementos do DOM
const body = document.body;
const themeTitle = document.getElementById('theme-title');
const lightBtn = document.getElementById('light-btn');
const darkBtn = document.getElementById('dark-btn');
const toggleBtn = document.getElementById('toggle-btn');

// Função para aplicar o tema claro
function setLightTheme() {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
    themeTitle.textContent = 'Tema Claro';
}

// Função para aplicar o tema escuro
function setDarkTheme() {
    body.classList.remove('light-theme');
    body.classList.add('dark-theme');
    themeTitle.textContent = 'Tema Escuro';
}

// Função para alternar entre os temas
function toggleTheme() {
    if (body.classList.contains('light-theme')) {
        setDarkTheme();
    } else {
        setLightTheme();
    }
}

// Adicionando eventos de clique
lightBtn.addEventListener('click', setLightTheme);
darkBtn.addEventListener('click', setDarkTheme);
toggleBtn.addEventListener('click', toggleTheme);