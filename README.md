# Fundo Mágico

O **Fundo Mágico** é uma página onde o usuário escreve uma descrição de um background e a aplicação gera o HTML e o CSS usando IA.

Neste projeto, eu pratiquei HTML, CSS e JavaScript. Também tentei fazer uma página pequena que se comunica com uma API externa.

## Visual do projeto



## Sobre o projeto

Ao preencher o campo de descrição e clicar no botão, o JavaScript envia o texto para um webhook do n8n. Depois, o resultado enviado pela API é convertido em um objeto JavaScript e usado para:

- Mostrar uma prévia do background.
- Mostrar o código HTML gerado.
- Mostrar o código CSS gerado.
- Aplicar o CSS na página.

Exemplo de descrição:

```text
Um gradiente azul suave que vai de azul claro ao azul escuro
```

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API
- n8n
- Google Fonts

## Estrutura das pastas

```text
Projeto - Fundo Mágico/
├── index.html
├── src/
│   ├── css/
│   │   ├── estilos.css
│   │   ├── reset.css
│   │   └── responsivo.css
│   ├── img/
│   │   ├── bg.JPG
│   │   └── captura-tela-projeto.png
│   └── js/
│       ├── index.js
│       └── index1.js
└── README.md
```

- `index.html`: estrutura da página.
- `src/css/estilos.css`: estilos principais.
- `src/css/responsivo.css`: ajustes para telas menores.
- `src/css/reset.css`: configurações básicas para o reset da página.
- `src/js/index.js`: código responsável por enviar a descrição e mostrar o resultado.
- `src/js/index1.js`: segunda versão do JavaScript com validação e controle do botão.
- `src/img/bg.JPG`: imagem usada como fundo da página.

## Como executar

Como o projeto usa apenas HTML, CSS e JavaScript, não é necessário instalar pacotes.

### Opção 1: abrindo pelo VS Code

1. Abra a pasta do projeto no VS Code.
2. Instale uma extensão de servidor local, como o Live Server.
3. Clique com o botão direito no arquivo `index.html`.
4. Escolha a opção para abrir com o Live Server.

### Opção 2: usando o servidor local do VS Code

O arquivo `.vscode/launch.json` está configurado para abrir o projeto em `http://localhost:8080`. É necessário que um servidor esteja funcionando nessa porta.

Depois de executar o projeto, digite uma descrição no campo e clique em **Gerar Background**.

## Como funciona o JavaScript

O código principal está no arquivo `src/js/index.js`.

Quando o formulário é enviado, o JavaScript:

1. Impede que a página seja recarregada.
2. Pega o texto escrito pelo usuário.
3. Verifica se o campo não está vazio.
4. Muda o texto do botão enquanto espera o resultado.
5. Envia uma requisição `POST` para o webhook do n8n.
6. Recebe o retorno da API.
7. Remove possíveis marcações de código JSON.
8. Transforma o texto recebido em objeto usando `JSON.parse()`.
9. Coloca o HTML e o CSS na tela.

O retorno esperado da API é parecido com este:

```json
{
  "html": "<div>Exemplo de HTML</div>",
  "css": "div { background: linear-gradient(#4facfe, #00f2fe); }"
}
```

## Responsividade

Na tela maior, os códigos de HTML e CSS aparecem lado a lado. Em telas menores que 768 pixels, eles ficam um abaixo do outro.

O projeto também altera o tamanho do título e do subtítulo em dispositivos menores.

## Observações

- A geração depende de uma API externa.
- Se a API estiver fora do ar ou demorar para responder, o projeto mostra uma mensagem de erro.
- O código principal usado na página é `src/js/index.js`.
- O arquivo `index1.js` é uma versão alternativa e não está conectado ao `index.html`.
- O projeto ainda pode ser melhorado com mais validações e uma mensagem de erro diferente para cada problema.

## Possíveis melhorias

- Salvar os backgrounds gerados.
- Criar um botão para copiar o código CSS.
- Criar um botão para copiar o código HTML.
- Mostrar uma mensagem quando o campo estiver vazio.
- Adicionar animações de carregamento.
- Melhorar o tratamento de respostas inválidas da API.
- Permitir copiar a descrição que foi usada.

## Autor

Projeto desenvolvido durante os estudos de desenvolvimento front-end.