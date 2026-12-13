function copyButtonText(button) {
  // Захист від повторного натискання під час анімації
  if (button.classList.contains('copied')) return;

  const textToCopy = button.innerText;

  const showSuccess = () => {
    button.classList.add('copied');
    button.innerText = 'Скопійовано!';
    setTimeout(() => {
      button.classList.remove('copied');
      button.innerText = textToCopy;
    }, 1500);
  };

  // Основний метод (працює на HTTPS)
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(textToCopy).then(showSuccess).catch(err => {
      console.error('Помилка копіювання: ', err);
    });
  } else {
    // Запасний метод (працює при відкритті файлу напряму з комп'ютера)
    const textArea = document.createElement('textarea');
    textArea.value = textToCopy;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    showSuccess();
  }
}
