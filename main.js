function copyButtonText(button) {
    // Захист від повторного натискання під час показу "Скопійовано!"
    if (button.dataset.copying === 'true') return;

    const originalHTML = button.innerHTML;
    const textToCopy = button.dataset.copy || button.innerText.trim();

    navigator.clipboard.writeText(textToCopy).then(() => {
        button.dataset.copying = 'true';
        button.classList.add('copied');
        button.innerHTML = '<i class="fa-solid fa-check"></i>&nbsp;Скопійовано!';

        setTimeout(() => {
            button.classList.remove('copied');
            button.innerHTML = originalHTML;
            delete button.dataset.copying;
        }, 1500);
    }).catch(err => {
        console.error('Не вдалося скопіювати текст:', err);
    });
}
