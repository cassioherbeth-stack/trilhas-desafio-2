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

document.getElementById('telefone').addEventListener('blur', telefone);
document.getElementById('email').addEventListener('blur', email);

document.getElementById('formInscricao').addEventListener('submit', function(evento) {
    evento.preventDefault();
    telefone();
    email();
});

document.getElementById('formInscricao').addEventListener('reset', function() {
    erro('Telefone', '');
    erro('Email', '');
});
