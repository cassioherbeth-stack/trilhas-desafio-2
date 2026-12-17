# Trilhas — Desafio 2

## Formulário de inscrição com validação

Projeto desenvolvido em dupla para o Desafio 2 do Programa Trilhas, na trilha de Desenvolvimento Front-end. A proposta foi construir uma página de inscrição seguindo o modelo disponibilizado no Figma, aplicando HTML, CSS e JavaScript.

**[Acessar a aplicação publicada](https://cassioherbeth-stack.github.io/trilhas-desafio-2/)**

## Tecnologias utilizadas

- **HTML5:** estrutura da página, campos e rótulos do formulário.
- **CSS3:** estilização, cores, espaçamentos e organização do layout.
- **JavaScript:** máscaras de entrada, validação dos dados e mensagens de erro.
- **Figma:** referência visual para a construção da interface.
- **Git e GitHub:** controle de versão e colaboração.
- **GitHub Pages:** publicação da aplicação.

## Funcionalidades

O formulário apresenta campos de nome completo, data de nascimento, CPF, sexo, e-mail, telefone e aceite dos termos.

As validações implementadas em JavaScript são:

| Campo | Validação |
| --- | --- |
| Telefone | Formato e quantidade de 10 ou 11 dígitos, incluindo DDD. |
| E-mail | Verificação do formato do endereço. |
| CPF | Quantidade de dígitos, rejeição de sequências repetidas e cálculo dos dígitos verificadores. |
| Data de nascimento | Formato DD/MM/AAAA, existência da data, ano a partir de 1900 e rejeição de datas futuras. |

O formulário também possui máscaras para CPF e data de nascimento, mensagens de erro junto aos respectivos campos, confirmação visual quando as quatro validações são satisfeitas e botão de cancelamento para limpar os dados e as mensagens.

A aplicação é uma demonstração acadêmica executada no navegador. Não envia inscrições a um servidor nem possui banco de dados. Nome, sexo e aceite dos termos não possuem validação personalizada nesta versão.

## Como executar

Acesse a [versão publicada](https://cassioherbeth-stack.github.io/trilhas-desafio-2/) ou execute localmente:

```bash
git clone https://github.com/cassioherbeth-stack/trilhas-desafio-2.git
cd trilhas-desafio-2
```

Abra o arquivo `index.html` no navegador. Também é possível abrir a pasta no Visual Studio Code e usar a extensão Live Server. Não é necessário instalar dependências.

Para testar o formulário, utilize dados fictícios.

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
