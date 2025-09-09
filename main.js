document.addEventListener('DOMContentLoaded', () => {
    const aiForm = document.getElementById('ai-form');
    const promptInput = document.getElementById('prompt-input');
    const responseText = document.getElementById('response-text');
    const responseContainer = document.getElementById('response-container');

    aiForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const prompt = promptInput.value.trim();
        if (!prompt) {
            alert('Please enter a prompt.');
            return;
        }

        responseText.textContent = 'Thinking...';

        try {
            const res = await fetch('http://localhost:5000/api/ai', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt }),
            });

            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }

            const data = await res.json();
            responseText.textContent = data.response;

        } catch (error) {
            console.error('Error fetching AI response:', error);
            responseText.textContent = 'Sorry, something went wrong. Please try again.';
        }
    });
});