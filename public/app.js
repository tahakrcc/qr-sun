document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('email-form');
    const input = document.getElementById('email-input');
    const submitBtn = document.getElementById('submit-btn');
    const messageContainer = document.getElementById('message-container');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = input.value.trim();
        if (!email) return;

        // Visual loading state
        submitBtn.disabled = true;
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Gönderiliyor...</span>';
        messageContainer.className = 'message-container';
        messageContainer.innerHTML = '';

        try {
            const response = await fetch('/api/save-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (data.success) {
                showMessage(data.message, 'success');
                form.reset();
            } else {
                showMessage(data.message, 'error');
            }
        } catch (error) {
            console.error('Submission error:', error);
            showMessage('Bir bağlantı hatası oluştu. Lütfen tekrar deneyin.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    });

    function showMessage(text, type) {
        messageContainer.innerHTML = text;
        messageContainer.className = `message-container show ${type}-msg`;
        
        // Auto hide after 5 seconds if success
        if (type === 'success') {
            setTimeout(() => {
                messageContainer.classList.remove('show');
            }, 5000);
        }
    }
});
