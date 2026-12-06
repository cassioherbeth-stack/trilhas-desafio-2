function erro(campo, mensagem) {
    document.getElementById('erro' + campo).textContent = mensagem;
    document.getElementById(campo.toLowerCase()).classList.toggle('invalido', mensagem !== '');
}

function telefone() {
    const valor = document.getElementById('telefone').value.trim();
    const numeros = valor.replace(/\D/g, '');
    const formato = /^[0-9()\s-]+$/.test(valor);

    if (!formato || (numeros.length !== 10 && numeros.length !== 11)) {
        erro('Telefone', 'Insira um telefone válido com DDD.');
        return false;
    }

    erro('Telefone', '');
    return true;
}

function email() {
    const valor = document.getElementById('email').value.trim();
    const formato = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

    if (!formato.test(valor)) {
        erro('Email', 'Insira um e-mail válido.');
        return false;
    }

    erro('Email', '');
    return true;
}

function dataNascimento() {
    const valor = document.getElementById('data').value.trim();
    const partes = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

    if (!partes) {
        erro('Data', 'Insira uma data válida no formato DD/MM/AAAA.');
        return false;
    }

    const dia = Number(partes[1]);
    const mes = Number(partes[2]);
    const ano = Number(partes[3]);

    const data = new Date(ano, mes - 1, dia);
    const existe = data.getFullYear() === ano
        && data.getMonth() === mes - 1
        && data.getDate() === dia;

    if (!existe || ano < 1900) {
        erro('Data', 'Essa data não existe. Insira uma data válida.');
        return false;
    }

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (data > hoje) {
        erro('Data', 'A data de nascimento não pode estar no futuro.');
        return false;
    }

    erro('Data', '');
    return true;
}

function calcularDigito(numeros, tamanho) {
    let soma = 0;
    for (let i = 0; i < tamanho; i++) {
        soma += Number(numeros[i]) * (tamanho + 1 - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
}

function cpf() {
    const numeros = document.getElementById('cpf').value.replace(/\D/g, '');
    const repetido = /^(\d)\1{10}$/.test(numeros);

    if (numeros.length !== 11 || repetido) {
        erro('Cpf', 'Insira um CPF válido.');
        return false;
    }

    const digito1 = calcularDigito(numeros, 9);
    const digito2 = calcularDigito(numeros, 10);

    if (digito1 !== Number(numeros[9]) || digito2 !== Number(numeros[10])) {
        erro('Cpf', 'Insira um CPF válido.');
        return false;
    }

    erro('Cpf', '');
    return true;
}

document.getElementById('cpf').addEventListener('input', function() {
    const n = this.value.replace(/\D/g, '').slice(0, 11);
    let texto = n;

    if (n.length > 9) {
        texto = n.slice(0, 3) + '.' + n.slice(3, 6) + '.' + n.slice(6, 9) + '-' + n.slice(9);
    } else if (n.length > 6) {
        texto = n.slice(0, 3) + '.' + n.slice(3, 6) + '.' + n.slice(6);
    } else if (n.length > 3) {
        texto = n.slice(0, 3) + '.' + n.slice(3);
    }

    this.value = texto;
});
document.getElementById('data').addEventListener('input', function() {
    const n = this.value.replace(/\D/g, '').slice(0, 8);
    let texto = n;

    if (n.length > 4) {
        texto = n.slice(0, 2) + '/' + n.slice(2, 4) + '/' + n.slice(4);
    } else if (n.length > 2) {
        texto = n.slice(0, 2) + '/' + n.slice(2);
    }

    this.value = texto;
});


document.getElementById('telefone').addEventListener('blur', telefone);
document.getElementById('email').addEventListener('blur', email);
document.getElementById('data').addEventListener('blur', dataNascimento);
document.getElementById('cpf').addEventListener('blur', cpf);

document.getElementById('formInscricao').addEventListener('submit', function(evento) {
    evento.preventDefault();
    const resultados = [dataNascimento(), cpf(), email(), telefone()];
    const tudoCerto = resultados.every(function(ok) { return ok; });

    document.getElementById('resultado').textContent =
        tudoCerto ? 'Inscrição realizada com sucesso!' : '';
});

document.getElementById('formInscricao').addEventListener('reset', function() {
    erro('Data', '');
    erro('Cpf', '');
    erro('Email', '');
    erro('Telefone', '');
    document.getElementById('resultado').textContent = '';
});
