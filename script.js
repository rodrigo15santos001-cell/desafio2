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

    // 3. Validando o CPF
    const cpf = document.getElementById('cpf');
    const erroCpf = document.getElementById('erro-cpf');

    if (!validarCPF(cpf.value.trim())) {
        cpf.classList.add('input-erro');
        erroCpf.textContent = 'Insira um CPF válido';
        temErro = true;
    } else {
        cpf.classList.remove('input-erro');
        erroCpf.textContent = '';
    }

    // 4. Validando Data de Nascimento
    const nascimento = document.getElementById('nascimento');
    const erroNascimento = document.getElementById('erro-nascimento');

    if (!validarData(nascimento.value.trim())) {
        nascimento.classList.add('input-erro');
        erroNascimento.textContent = 'Insira uma data de nascimento válida';
        temErro = true;
    } else {
        nascimento.classList.remove('input-erro');
        erroNascimento.textContent = '';
    }

    // Verifica se todos os campos estão corretos
    if (!temErro) {
        alert('Todos os dados foram validados com sucesso!');
    }
});


// Função para validar o CPF
function validarCPF(cpf) {

    // Verificando o formato do CPF
    if (!/^(\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(cpf)) {
        return false;
    }

    // Remove pontos e hífen
    cpf = cpf.replace(/\D/g, '');

    // Verifica a quantidade de números
    if (cpf.length !== 11) {
        return false;
    }

    // Rejeita CPFs com todos os números iguais
    if (/^(\d)\1{10}$/.test(cpf)) {
        return false;
    }

    // Calcula o primeiro dígito verificador
    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(cpf[i]) * (10 - i);
    }

    let primeiroDigito = (soma * 10) % 11;

    if (primeiroDigito === 10) {
        primeiroDigito = 0;
    }

    if (primeiroDigito !== Number(cpf[9])) {
        return false;
    }

    // Calcula o segundo dígito verificador
    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(cpf[i]) * (11 - i);
    }

    let segundoDigito = (soma * 10) % 11;

    if (segundoDigito === 10) {
        segundoDigito = 0;
    }

    if (segundoDigito !== Number(cpf[10])) {
        return false;
    }

    return true;
}


// Função para validar a data de nascimento
function validarData(data) {

    // Verifica o formato DD/MM/AAAA
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(data)) {
        return false;
    }

    // Separa dia, mês e ano
    const partes = data.split('/');

    const dia = Number(partes[0]);
    const mes = Number(partes[1]);
    const ano = Number(partes[2]);

    // Verifica os valores básicos
    if (dia < 1 || dia > 31 || 
        mes < 1 || mes > 12 || ano < 1) {
        return false;
    }

    // Cria uma data com os valores informados
    const dataNascimento = new Date(0);
    dataNascimento.setFullYear(ano, mes - 1, dia);
    dataNascimento.setHours(0, 0, 0, 0);

    // Verifica se a data realmente existe
    if (dataNascimento.getDate() !== dia ||
        dataNascimento.getMonth() !== mes - 1 ||
        dataNascimento.getFullYear() !== ano) {
        return false;
    }

    // Obtém a data atual
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    // Não permite datas futuras
    if (dataNascimento > hoje) {
        return false;
    }

    return true;
}