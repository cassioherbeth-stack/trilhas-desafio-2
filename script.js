const formulario = document.getElementById('formInscricao');

function erro(campo, mensagem) {
    document.getElementById('erro' + campo).textContent = mensagem;
    document.getElementById(campo.toLowerCase()).classList.toggle('invalido', mensagem !== '');
}

function telefone() {
    const valor = document.getElementById('telefone').value.trim();
    const numeros = valor.replace(/\D/g, '');
    const formatoCorreto = /^[0-9()\s-]+$/.test(valor);

    if (!formatoCorreto || (numeros.length !== 10 && numeros.length !== 11)) {
        erro('Telefone', 'Insira um telefone válido com DDD.');
        return false;
    }

    erro('Telefone', '');
    return true;
}

function email() {
    const valor = document.getElementById('email').value.trim();
    const formatoEmail = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

    if (!formatoEmail.test(valor)) {
        erro('Email', 'Insira um e-mail válido.');
        return false;
    }

    erro('Email', '');
    return true;
}

function nascimento() {
    const texto = document.getElementById('nascimento').value.trim();
    const partes = texto.split('/');
    let valido = false;

    if (/^\d{2}\/\d{2}\/\d{4}$/.test(texto)) {
        const dia = Number(partes[0]);
        const mes = Number(partes[1]);
        const ano = Number(partes[2]);
        const data = new Date(ano, mes - 1, dia);

        valido = data.getDate() === dia &&
                 data.getMonth() === mes - 1 &&
                 data.getFullYear() === ano &&
                 data <= new Date();
    }

    erro('Nascimento', valido ? '' : 'Insira uma data válida que não seja futura.');
    return valido;
}

function cpf() {
    const numero = document.getElementById('cpf').value.replace(/\D/g, '');
    let valido = numero.length === 11 && !/^(\d)\1{10}$/.test(numero);

    if (valido) {
        for (let tamanho = 9; tamanho <= 10; tamanho++) {
            let soma = 0;

            for (let i = 0; i < tamanho; i++) {
                soma += Number(numero[i]) * (tamanho + 1 - i);
            }

            let digito = (soma * 10) % 11;
            if (digito === 10) digito = 0;

            if (digito !== Number(numero[tamanho])) {
                valido = false;
                break;
            }
        }
    }

    erro('Cpf', valido ? '' : 'Insira um CPF válido.');
    return valido;
}

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const telOk = telefone();
    const emailOk = email();
    const dataOk = nascimento();
    const cpfOk = cpf();

    const resultado = document.getElementById('resultado');
    resultado.textContent = '';

    if (telOk && emailOk && dataOk && cpfOk) {
        resultado.textContent = 'Dados preenchidos corretamente!';
    }
});

formulario.addEventListener('reset', function() {
    for (const campo of ['Telefone', 'Email', 'Nascimento', 'Cpf']) {
        erro(campo, '');
    }
    document.getElementById('resultado').textContent = '';
});
