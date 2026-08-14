const email = document.querySelector('input[type="email"]');
const newPassword = document.querySelector('#new-password');
const confirmNewPassword = document.querySelector('#confirm-new-password');
const button = document.querySelector('button');

button.addEventListener('click', (event) => {
    event.preventDefault();

    const emailValue = email.value;
    const newPasswordValue = newPassword.value;
    const confirmNewPasswordvalue = confirmNewPassword.value;

    if (
        !emailValue ||
        !newPasswordValue ||
        !confirmNewPasswordvalue
    ) return alert('Preencha todos os campos.');


    if (emailValue !== sessionStorage.getItem('email'))
        return alert('Email não registrado');

    if (newPasswordValue !== confirmNewPasswordvalue)
        return alert('As senhas não coincidem. Tente novamente.');

    sessionStorage.setItem('password', newPasswordValue);

    alert('Senha atualizada com sucesso');

    window.location.href = './login.html';
});