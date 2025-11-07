document.querySelector('.conteiner_1').addEventListener('submit', async (event) => {
  event.preventDefault();

  const emailInput = document.querySelector('.email-input');
  const passwordInput = document.querySelector('.password-input');

  try {
    const response = await fetch('https://webfinalapi.mobydev.kz/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: emailInput.value,
        password: passwordInput.value,
      })
    });

    if (response.ok) {
      const data = await response.json();  // жауапты аламыз
      localStorage.setItem('authToken', data.token);  // токенді сақтау
      alert('Сіз сәтті кірдіңіз!');
      window.location.href = './index.html';  // басты бетке бағыттау
    } else {
      alert("Неверные данные. Қайта тексеріңіз!");
    }
  } catch (error) {
    console.error('Ошибка при авторизации:', error);
    alert('Сервермен байланыс кезінде қате!');
  }
});







