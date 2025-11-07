
const authToken = localStorage.getItem("authToken");
if (!authToken) {
  alert("Жаңалық қосу үшін алдымен жүйеге кіріңіз!");
  window.location.href = "./login.html";
}

const headerAuth = document.querySelector('.header_author');
if (authToken) {
  headerAuth.innerHTML = '<a href="#" id="logout-link" style="color:#ffffff">Выйти</a>';
  headerAuth.style.backgroundColor = 'red';
  document.getElementById('logout-link').addEventListener('click', () => {
    localStorage.removeItem('authToken');
    window.location.href = './login.html';
  });
}

document.querySelector('.button-blue').addEventListener('click', async (event) => {
  event.preventDefault();

  const title = document.querySelector('.news_input').value;
  const categoryId = document.querySelector('.news-categorya').value;
  const content = document.querySelector('.news-contents').value;
  const thumbnail = document.querySelector('.cover-input').files[0];

  

  if (!title || !categoryId || !content || !thumbnail) {
    alert('Барлық өрісті толтырыңыз');
    return;
  }

  const formData = new FormData();
  formData.append('title', title);
  formData.append('categoryId', categoryId);
  formData.append('content', content);
  formData.append('thumbnail', thumbnail);

 try {
    const response = await fetch('https://webfinalapi.mobydev.kz/news', {
      method: 'POST',
      headers: {
        "Authorization": `Bearer ${authToken}`,
        'Accept': 'application/json',
      },
      body: formData
    });

    if (response.ok) {
      alert('Жаңалық сәтті қосылды!');
      window.location.href = './index.html';
    } else {
      const errorData = await response.json();
      alert('Қате: ' + JSON.stringify(errorData));
    }
  } catch (error) {
    alert('Серверге қосылу қатесі');
    console.error(error);
  }
});

