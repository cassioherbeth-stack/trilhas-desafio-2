# Trilhas - Desafio 2

## Formulário de Inscrição com Validação

Projeto desenvolvido para o Desafio 2 do Programa Trilhas, com o objetivo de criar uma página de inscrição seguindo o modelo disponibilizado no Figma.

O formulário utiliza HTML, CSS e JavaScript para estruturar a página, estilizar os elementos e validar os dados informados pelo usuário.

## Tecnologias utilizadas

- **HTML5:** estrutura da página e dos campos do formulário.
- **CSS3:** estilização, cores, espaçamentos e organização do layout.
- **JavaScript:** validação dos campos e exibição de mensagens de erro.

## Funcionalidades

O formulário foi planejado para conter os seguintes campos:

- Nome completo
- Data de nascimento
- CPF
- Sexo
- E-mail
- Telefone
- Aceite dos termos e condições

As validações previstas são:

- **Telefone:** verificar se possui DDD e 10 ou 11 dígitos.
- **E-mail:** conferir se o endereço possui um formato válido.
- **CPF:** verificar os 11 dígitos e a validade do CPF.
- **Data de nascimento:** impedir datas inexistentes ou futuras.

Quando um dado inválido for informado, uma mensagem de erro deverá aparecer abaixo do campo correspondente.

## Como executar o projeto

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Instale a extensão Live Server, caso ainda não tenha.
4. Clique com o botão direito no arquivo `index.html`.
5. Selecione **Open with Live Server** para visualizar o formulário no navegador.

## Estrutura do projeto

```text
trilhas-desafio-2/
├── index.html
├── style.css
├── script.js
├── imagens/
│   ├── ilustracao.png
│   └── logo.png
└── README.md
```

## Autores

- Cássio Herbeth Rodrigues Araújo
- Pedro Lucas Morais Matos

**Programa Trilhas — Desafio 2 | Desenvolvimento Front-end**