function copyButtonText(button) {
    // Якщо кнопка вже показує "Скопійовано!", не перезаписуємо її оригінальний текст
    if (button.dataset.copying === 'true') return;

    const originalHTML = button.innerHTML;
    const textToCopy = button.dataset.copy || button.innerText.trim();

    navigator.clipboard.writeText(textToCopy).then(() => {
        button.dataset.copying = 'true';
        button.classList.add('copied');
        button.textContent = 'Скопійовано!';

        setTimeout(() => {
            button.classList.remove('copied');
            button.innerHTML = originalHTML;
            delete button.dataset.copying;
        }, 1500);
    }).catch(err => {
        console.error('Не вдалося скопіювати текст:', err);
    });
}