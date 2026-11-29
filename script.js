const form = document.getElementById('cadastroForm');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio do formulário se houver erro

    let temErro = false;

    // 1. Validação de E-mail
    // Regra: precisa ter formato de e-mail, com @ e um domínio (ex.: nome@email.com)
    const email = document.getElementById('email');
    const erroEmail = document.getElementById('erro-email');
    const valorEmail = email.value.trim();
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valorEmail);

    if (!emailValido) {
        email.classList.add('input-erro');
        erroEmail.textContent = 'Insira um e-mail válido (ex.: nome@email.com).';
        temErro = true;
    } else {
        email.classList.remove('input-erro');
        erroEmail.textContent = '';
    }

    // 2. Validação de Telefone
    // Regra: precisa ter DDD + número (10 ou 11 números no total) e não pode ter letras
    const telefone = document.getElementById('telefone');
    const erroTelefone = document.getElementById('erro-telefone');
    const valorTelefone = telefone.value.trim();

    // Verifica se há alguma letra no que foi digitado
    const temLetras = /[a-zA-Z]/.test(valorTelefone);
    // Extrai apenas os números (caso a pessoa digite parênteses, espaços ou traço, como (98) 98888-8888)
    const apenasNumeros = valorTelefone.replace(/\D/g, '');

    if (temLetras || (apenasNumeros.length !== 10 && apenasNumeros.length !== 11)) {
        telefone.classList.add('input-erro');
        erroTelefone.textContent = 'Insira um número de telefone válido';
        temErro = true;
    } else {
        telefone.classList.remove('input-erro');
        erroTelefone.textContent = '';
    }

    //
});