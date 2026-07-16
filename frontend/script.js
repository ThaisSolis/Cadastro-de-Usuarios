const form = document.getElementById('registerForm');
const messageDiv = document.getElementById('message');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch('http://localhost:3000/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();
        messageDiv.textContent = data.message;
        messageDiv.style.color = res.ok ? 'green' : 'red';

        if (res.ok) form.reset();
    } catch (err) {
        messageDiv.textContent = 'Erro ao conectar ao servidor';
        messageDiv.style.color = 'red';
    }
});
