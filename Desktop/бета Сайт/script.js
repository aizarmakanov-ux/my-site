const sendBtn = document.getElementById('sendBtn');
const postText = document.getElementById('postText');
const postList = document.getElementById('postList');

// Загружаем сохранённые посты
let posts = JSON.parse(localStorage.getItem('posts')) || [];

function renderPosts() {
  postList.innerHTML = '';
  posts.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'post';
    div.innerHTML = `
      <p>${p.text}</p>
      <small>🕓 ${p.date}</small>
    `;
    postList.prepend(div);
  });
}

sendBtn.addEventListener('click', () => {
  const text = postText.value.trim();
  if (text === '') return alert('Напиши хоть что-то!');
  const post = {
    text,
    date: new Date().toLocaleString()
  };
  posts.push(post);
  localStorage.setItem('posts', JSON.stringify(posts));
  postText.value = '';
  renderPosts();
});

renderPosts();
