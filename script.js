
const elementById = document.getElementById('target-element-1');

const elementBySelector = document.querySelector('#target-element-2');

const ACTIVE_CLASS = 'highlight-active';

function toggleColor(element) {
    if (element) {
        element.classList.toggle(ACTIVE_CLASS);
    }
}

if (elementById) {
    elementById.addEventListener('click', function() {
        toggleColor(elementById);
    });
}

if (elementBySelector) {
    elementBySelector.addEventListener('click', function() {
        toggleColor(elementBySelector);
    });
}

const imageContainer = document.getElementById('image-container');
const IMAGE_SRC = 'img/fastiv.jpg';
const IMAGE_WIDTH = 600;

function addImage() {
    let img = document.getElementById('main-image');

    if (!img) {
        const newImg = document.createElement('img');
        newImg.id = 'main-image';
        newImg.src = IMAGE_SRC;
        newImg.alt = 'Краєвид Фастова';
        newImg.width = IMAGE_WIDTH;
        newImg.style.transform = 'scale(1)';

        const anchor = document.createElement('a');
        anchor.href = 'https://fastiv-rada.gov.ua/';
        anchor.target = '_blank';

        anchor.appendChild(newImg);

        imageContainer.appendChild(anchor);
    } else {
        alert('Зображення вже присутнє на сторінці.');
    }
}

function zoomImage(factor) {
    const img = document.getElementById('main-image');
    if (!img) {
        alert('Спочатку додайте зображення!');
        return;
    }

    let currentScale = 1;
    const transformValue = img.style.transform;

    if (transformValue.includes('scale')) {
        const match = transformValue.match(/scale\(([^)]+)\)/);
        if (match && match[1]) {
            currentScale = parseFloat(match[1]);
        }
    }

    let newScale = currentScale * factor;

    if (newScale < 0.3) newScale = 0.3;
    if (newScale > 3) newScale = 3;

    img.style.transform = `scale(${newScale})`;
}

function removeImage() {
    const img = document.getElementById('main-image');
    if (img) {
        if (img.parentNode && img.parentNode.tagName === 'A') {
            imageContainer.removeChild(img.parentNode);
        } else {
            img.remove();
        }
    } else {
        alert('Нічого видаляти. Зображення вже відсутнє.');
    }
}