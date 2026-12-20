document.addEventListener('DOMContentLoaded', function () {
    // Objetivo:
    // Enviar um texto de um formulário para a API do n8n
    // e exibir o HTML e CSS do background gerado.

    const formulario = document.querySelector(".form-group");
    const descricaoInput = document.getElementById("description");

    // IDs corrigidos para bater com o HTML
    const codigoHtml = document.getElementById("html-code");
    const codigoCss = document.getElementById("css-code");
    const secaoPreview = document.getElementById("preview-section");

    formulario.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        const descricao = descricaoInput.value.trim();

        if (!descricao) {
            return;
        }

        mostrarCarregamento(true);

        try {
            const resposta = await fetch("https://deanw.app.n8n.cloud/webhook/Fundo-Magico", {  // URL da API do n8n
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ descricao }),
            });

            const texto = await resposta.json();
            console.log("RETORNO BRUTO:", texto);

            // Remove markdown caso a IA devolva ```json
            const textoLimpo = texto
                .replace(/```json/g, "")
                .replace(/```/g, "")
                .trim();

            const dados = JSON.parse(textoLimpo);

            codigoHtml.textContent = dados.html || "";
            codigoCss.textContent = dados.css || "";

            secaoPreview.style.display = "block";
            secaoPreview.innerHTML = dados.html || "";

            let tagEstilo = document.getElementById("estilo-dinamico");

            // Se essa tag já existir, remover antes de criar nova
            if (tagEstilo) {
                tagEstilo.remove();
            }

            if (dados.css) {
                tagEstilo = document.createElement("style");
                tagEstilo.id = "estilo-dinamico";
                tagEstilo.textContent = dados.css;
                document.head.appendChild(tagEstilo);
            }

        } catch (error) {
            console.error("erro ao enviar a requisição:", error);

            codigoHtml.textContent =
                "Ocorreu um erro ao gerar o background. Tente novamente.";
            codigoCss.textContent =
                "Erro ao gerar o estilo CSS. Tente novamente.";

            secaoPreview.style.display = "none";

        } finally {
            mostrarCarregamento(false);
        }
    });

    function mostrarCarregamento(estaCarregando) {
        const botaoEnviar = document.getElementById('generate-btn');

        if (estaCarregando) {
            botaoEnviar.textContent = "Carregando Background...";
        } else {
            botaoEnviar.textContent = "Gerar Background";
        }
    }
});