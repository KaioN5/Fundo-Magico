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
├── LICENSE
├── README.md
├── src/
│   ├── css/
│   │   ├── estilos.css
│   │   ├── reset.css
│   │   └── responsivo.css
│   ├── img/
│   │   └── bg.JPG
│   └── js/
│       └── index.js
└── workflow n8n/
    └── V2Agent-IA-background-code.json
```

- `index.html`: estrutura da página.
- `src/css/estilos.css`: estilos principais.
- `src/css/responsivo.css`: ajustes para telas menores.
- `src/css/reset.css`: configurações básicas para o reset da página.
- `src/js/index.js`: código responsável por enviar a descrição e mostrar o resultado.
- `src/img/bg.JPG`: imagem usada como fundo da página.
- `src/workflow n8n/V2Agent-IA-background-code.json`: workflow que recebe a descrição, gera o HTML/CSS com IA e responde ao front-end.

## Como executar

Como o projeto usa apenas HTML, CSS e JavaScript, não é necessário instalar pacotes.

### Opção 1: abrindo pelo VS Code

1. Abra a pasta do projeto no VS Code.
2. Instale uma extensão de servidor local, como o Live Server.
3. Clique com o botão direito no arquivo `index.html`.
4. Escolha a opção para abrir com o Live Server.

Depois de executar o projeto, digite uma descrição no campo e clique em **Gerar Background**.

## Importando e configurando o workflow no n8n

O workflow está em `src/workflow n8n/V2Agent-IA-background-code.json`. Para usá-lo:

1. Abra sua instância do [n8n](https://n8n.io/) e entre na área **Workflows**.
2. Selecione **Import from File** (ou **Import workflow**) e escolha o arquivo JSON do projeto.
3. Abra o workflow importado e configure o node **Google Gemini Chat Model** com uma credencial da API do Google Gemini. A credencial referenciada no arquivo exportado não contém sua chave e precisa ser substituída ou selecionada na sua instância.
4. Salve o workflow e clique em **Active** para ativá-lo.
5. Abra o node **Webhook** e copie a **Production URL**. O método configurado é `POST` e o caminho é `Fundo-Magico`.
6. Em `src/js/index.js`, substitua a URL usada no `fetch` pela Production URL copiada. Se estiver testando sem ativar o workflow, use a **Test URL** e mantenha o workflow em modo de teste no n8n.
7. Abra o site por um servidor local e envie uma descrição para confirmar que a execução aparece no n8n e que a página recebe o resultado.

O front-end envia um JSON neste formato:

```json
{
  "descricao": "Um gradiente azul suave que vai de azul claro ao azul escuro"
}
```

O workflow responde com JSON contendo `html`, `preview` e `css`. O workflow já configura cabeçalhos CORS para permitir a chamada pelo navegador; em uma implantação pública, restrinja as origens permitidas ao domínio do seu site.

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