const searchInput = document.querySelector('input[type="search"]');
const products = document.querySelectorAll('.prod');

const items = [];

function addItems(page, names) {
    names.forEach(function (name) {
        items.push({ name: name, page: page });
    });
}

addItems('T-shirt.html', ['T-shirt', 'Barcelona T-shirt', 'Manchester City T-shirt', 'Liverpool T-shirt',
    'Spain T-shirt', 'Real Madrid T-shirt', 'Al Ahly T-shirt', 'Bayern Munchen T-shirt',
    'AC Milan T-shirt', 'Arsenal T-shirt']);
addItems('jacket.html', ['Jacket', 'Al Ahly Jacket', 'Germany Jacket', 'Barcelona Jacket',
    'France Jacket', 'Zamalek Jacket', 'AC Milan Jacket', 'Argentina Jacket']);
addItems('shoes.html', ['Shoes']);

const list = document.createElement('div');
list.style.cssText = 'position:fixed; display:none; background:white; border-radius:8px; box-shadow:0 0 10px gray; max-height:250px; overflow-y:auto; min-width:230px; text-align:left; z-index:1000;';
document.body.appendChild(list);

const noResult = document.createElement('p');
noResult.textContent = 'No products found';
noResult.style.display = 'none';
document.querySelector('#shop').appendChild(noResult);

function placeList() {
    const rect = searchInput.getBoundingClientRect();
    list.style.top = rect.bottom + 5 + 'px';
    list.style.right = document.documentElement.clientWidth - rect.right + 'px';
}

function search() {
    const word = searchInput.value.trim().toLowerCase();
    const matches = items.filter(function (item) {
        return item.name.toLowerCase().includes(word);
    });

    list.innerHTML = '';
    matches.forEach(function (item) {
        const link = document.createElement('a');
        link.textContent = item.name;
        link.href = item.page;
        link.style.cssText = 'display:block; padding:8px 12px; color:black; text-decoration:none;';
        list.appendChild(link);
    });
    placeList();
    list.style.display = word !== '' && matches.length > 0 ? 'block' : 'none';

    let found = 0;
    products.forEach(function (product) {
        const page = product.querySelector('a').getAttribute('href');
        const show = matches.some(function (item) {
            return item.page === page;
        });
        product.style.display = show ? '' : 'none';
        if (show) found++;
    });
    noResult.style.display = found === 0 ? '' : 'none';
}

searchInput.addEventListener('input', search);
searchInput.addEventListener('focus', search);
window.addEventListener('scroll', placeList);
window.addEventListener('resize', placeList);

searchInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && list.style.display === 'block') {
        window.location.href = list.querySelector('a').href;
    }
});

document.addEventListener('click', function (event) {
    if (event.target !== searchInput && !list.contains(event.target)) {
        list.style.display = 'none';
    }
});

const form = document.querySelector('form');
const nameInput = form.querySelector('input[type="text"]');
const messageInput = form.querySelector('textarea');

form.addEventListener('submit', function (event) {
    event.preventDefault();  

    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (name.length < 3) {
        alert('Please enter your name (at least 3 letters)');
        return;
    }

    if (message === '') {
        alert('Please write your message');
        return;
    }

    alert('Thank you ' + name + '! Your message has been sent.');
    form.reset();   
});