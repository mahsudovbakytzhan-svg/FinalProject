/*function getNewsIdFromUrl(){
  const params = new URLSearchParams(window.location.search);
  return params.get('id')
}

const newsId = getNewsIdFromUrl();

const BASSE_URL = "https://webfinalapi.mobydev.kz"


async function fetchAndRenderNewsById() {
  try{
    const response = await fetch(`${BASSE_URL}/news/${newsId}`);
    if (!response.ok) throw new Error(`Ошибка HTTP:${response.status}`);
    
    const news = await response.json();
   document.querySelector('.news-title').textContent = news.title;
   document.querySelector('.news-author').textContent = news.author.name || "Неизвестный автор";
   document.querySelector('.news-date').textContent = new Date (news.createdAt).toLocaleDateString();
   document.querySelector('.news-category').textContent = news.category.name;
   document.querySelector('.news-image').src = `${BASSE_URL}${news.thumbnail}`;
   document.querySelector('.news-content').textContent = news.content
   
  }catch (error){
     console.error('Ошибка при палучении новостей:',error);
    
  }
  
}

document.addEventListener('DOMContentLoaded',()=>{
  const newsId = getNewsIdFromUrl();
  if(newsId){
    fetchAndRenderNewsById(newsId);
  }else{
    console.error('ID новости не найден в URL');
  }
});

const authToken = localStorage.getItem("authToken");

const headerAuth = document.querySelector('.header_author');
if (authToken) {
  headerAuth.textContent = 'Выйти';
  headerAuth.style.backgroundColor = 'red';     
  headerAuth.addEventListener('click', () => {
    localStorage.removeItem('authToken');
    window.location.reload();
  });
} else {
  headerAuth.textContent = 'Войти';
  headerAuth.style.backgroundColor = '';
  headerAuth.addEventListener('click', () => {
    window.location.href = './login.html';
  });
}

document.addEventListener('DOMContentLoaded',fetchAndRenderNewsById);*/

function getNewsIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

const BASSE_URL = "https://webfinalapi.mobydev.kz";

async function fetchAndRenderNewsById(newsId) {
  try {
    const response = await fetch(`${BASSE_URL}/news/${newsId}`);
    if (!response.ok) throw new Error(`Ошибка HTTP: ${response.status}`);
    
    const news = await response.json();

    document.querySelector('.news-title').textContent = news.title;
    document.querySelector('.news-author').textContent = news.author?.name || "Неизвестный автор";
    document.querySelector('.news-date').textContent = new Date(news.createdAt).toLocaleDateString();
    document.querySelector('.news-category').textContent = news.category?.name || "Без категории";
    document.querySelector('.news-image').src = `${BASSE_URL}${news.thumbnail}`;
    document.querySelector('.news-content').textContent = news.content;

  } catch (error) {
    console.error('Ошибка при получении новости:', error);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const newsId = getNewsIdFromUrl();
  if (newsId) {
    fetchAndRenderNewsById(newsId);
  } else {
    console.error('ID новости не найден в URL');
  }
});


// === Авторизация / Выйти ===
const authToken = localStorage.getItem("authToken");
const headerAuth = document.querySelector('.header_author');

if (authToken) {
  headerAuth.textContent = 'Выйти';
  headerAuth.style.backgroundColor = 'red';
  headerAuth.addEventListener('click', () => {
    localStorage.removeItem('authToken');
    window.location.reload();
  });
} else {
  headerAuth.textContent = 'Войти';
  headerAuth.addEventListener('click', () => {
    window.location.href = './login.html';
  });
}

