document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    const messageEl = document.getElementById('message');

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, rememberMe })
        });

        const data = await response.json();

        if (data.success) {
            messageEl.style.color = 'green';
            messageEl.innerText = 'Login successful!';
            // Save the token locally
            localStorage.setItem('token', data.token);
        } else {
            messageEl.style.color = 'red';
            messageEl.innerText = data.message;
        }
    } catch (err) {
        messageEl.style.color = 'red';
        messageEl.innerText = 'Something went wrong.';
    }
});