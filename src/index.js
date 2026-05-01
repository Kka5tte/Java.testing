import { CardWidget } from './ui/CardWidget';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('payment-form');
  
  if (form) {
      const widget = new CardWidget('#card-number-input', {
        submitButtonSelector: 'button[type="submit"]',
        onStatusChange: (state) => {
          console.log('Card status updated:', state);
          
          // Дополнительная логика, если нужна (например, показать текст ошибки)
          const msgDiv = document.getElementById('validation-message');
          if (msgDiv) {
              if (state.number.length > 0 && !state.isValid) {
                  // Проверяем, почему невалидно
                  if (!state.system) {
                      msgDiv.textContent = 'Неизвестная платежная система';
                      msgDiv.style.color = '#e74c3c';
                  } else if (!state.system.isValidLength) {
                       msgDiv.textContent = `Некорректная длина номера для ${state.system.name}`;
                       msgDiv.style.color = '#e74c3c';
                  } else {
                       msgDiv.textContent = 'Неверный номер карты (ошибка контрольной суммы)';
                       msgDiv.style.color = '#e74c3c';
                  }
              } else if (state.isValid) {
                  msgDiv.textContent = 'Карта принята';
                  msgDiv.style.color = '#2ecc71';
              } else {
                  msgDiv.textContent = '';
              }
          }
        }
      });
      
      // Обработка сабмита формы
      form.addEventListener('submit', (e) => {
          e.preventDefault();
          const state = widget.getState();
          
          if (state.isValid) {
              alert(`Форма отправлена! \nСистема: ${state.system.name}\nТокен карты: ...`);
              // Здесь реальный fetch запрос на бэкенд
          } else {
              // На случай, если кто-то обошел disabled атрибут через DevTools
              alert('Пожалуйста, исправьте номер карты');
          }
      });
      
      window.cardWidget = widget;
  }
});