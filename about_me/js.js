const bgMusicSelect = document.getElementById('bg_music_select');
const bgAudio = document.getElementById('bg_audio');

bgMusicSelect.addEventListener('change', function () {
    if (bgMusicSelect.value === 'off') {
        bgAudio.pause();
        bgAudio.currentTime = 0;
    } else {
        bgAudio.src = bgMusicSelect.value;
        bgAudio.play();
    }
});

const URL = 'https://jsonplaceholder.typicode.com/posts';
const getBtn = document.getElementById('get_btn');
const itemsList = document.getElementById('items_list');

// 1. GET-запрос (получаем данные и рисуем на странице)
getBtn.addEventListener('click', async function () {
    const response = await fetch(URL + '?_limit=5'); // берём 5 штук для примера
    const data = await response.json();

    itemsList.innerHTML = ''; // очищаем список перед вставкой

    data.forEach(item => {
        const li = document.createElement('li');
        li.className = 'api_item';
        li.innerHTML = `
            <span>${item.title}</span>
            <button class="del_btn" onclick="deleteItem(${item.id}, this)">Удалить</button>
        `;
        itemsList.appendChild(li);
    });
});

// 2. DELETE-запрос (удаляем по id на сервере и убираем со страницы)
async function deleteItem(id, btn) {
    await fetch(URL + '/' + id, {
        method: 'DELETE'
    });

    btn.parentElement.remove(); // удаляем строчку <li> из HTML
}