import loadContact from './contact.js';
import loadHome from './home.js';
import loadMenu from './menu.js';
import './style.css';

const container = document.getElementById('content');
const navButtons = {
    Home: document.getElementById('Home'),
    Menu: document.getElementById('Menu'),
    Contact: document.getElementById('Contact'),
};

function renderTab(tabName) {
    container.innerHTML = '';

    Object.entries(navButtons).forEach(([name, btn]) => {
        btn.classList.toggle('active', name === tabName);
    });

    if (tabName === 'Home') {
        container.appendChild(loadHome(renderTab));
    } else if (tabName === 'Menu') {
        container.appendChild(loadMenu());
    } else if (tabName === 'Contact') {
        container.appendChild(loadContact());
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

navButtons.Home.addEventListener('click', () => renderTab('Home'));
navButtons.Menu.addEventListener('click', () => renderTab('Menu'));
navButtons.Contact.addEventListener('click', () => renderTab('Contact'));

renderTab('Home');