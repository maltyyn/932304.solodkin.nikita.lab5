const postArea = document.getElementById('posts');
const modal = document.getElementById('modal');
const tmpl = document.getElementById('post-template');

const newsList = [
    {
        id: 1,
        title: 'Новость 1',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae voluptatum suscipit sed delectus facere veritatis autem quisquam unde nam doloribus?',
        text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet asperiores aut nihil! Corporis debitis labore fugiat id, eligendi ratione veritatis!
Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam hic, ipsa, ullam, cupiditate eveniet at voluptate corrupti commodi nobis ratione voluptatem! Vel animi totam cupiditate doloribus ad ab exercitationem officia eveniet impedit? Deleniti quasi nisi consectetur perspiciatis quibusdam nostrum, enim perferendis nam, magni molestias recusandae id libero vitae, repudiandae praesentium.`
    },
    {
        id: 2,
        title: 'Новость 2',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae voluptatum suscipit sed delectus facere veritatis autem quisquam unde nam doloribus?',
        text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. A alias.
Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam hic, ipsa, ullam, cupiditate eveniet at voluptate corrupti commodi nobis ratione voluptatem! Vel animi totam cupiditate doloribus ad ab exercitationem officia eveniet impedit? Deleniti quasi nisi consectetur perspiciatis quibusdam nostrum, enim perferendis nam, magni molestias recusandae id libero vitae, repudiandae praesentium.`
    },
    {
        id: 3,
        title: 'Новость 3',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae voluptatum suscipit sed delectus facere veritatis autem quisquam unde nam doloribus?',
        text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. A alias 2.
Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam hic, ipsa, ullam, cupiditate eveniet at voluptate corrupti commodi nobis ratione voluptatem! Vel animi totam cupiditate doloribus ad ab exercitationem officia eveniet impedit? Deleniti quasi nisi consectetur perspiciatis quibusdam nostrum, enim perferendis nam, magni molestias recusandae id libero vitae, repudiandae praesentium.`
    }
];

// создание карточек
for (const item of newsList) {
    const node = tmpl.content.cloneNode(true);
    node.querySelector('.card-title').textContent = item.title;
    node.querySelector('.card-desc').textContent = item.desc;
    node.querySelector('.card-btn').addEventListener('click', () => showModal(item));
    postArea.appendChild(node);
}

// функция открытия всплывающего окна
function showModal(post) {
    modal.querySelector('.window-title').textContent = post.title;
    modal.querySelector('.window-text').textContent = `${post.title}: ${post.text}`;
    modal.classList.add('active');
}

// закрытие окна по клику
modal.addEventListener('click', () => {
    modal.classList.remove('active');
});
