document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.querySelector(".form-group");
    const descricaoInput = document.getElementById("description");

    const codigoHtml = document.getElementById("html-code");
    const codigoCss = document.getElementById("css-code");
    const secaoPreview = document.getElementById("preview-section");
    const botaoEnviar = document.getElementById("generate-btn");
    const textoBotao = document.getElementById("btn-text");

    formulario.addEventListener("submit", async function (evento) {
        evento.preventDefault();

        const descricao = descricaoInput.value.trim();

        if (!descricao) {
            alert("Digite uma descrição para gerar o background.");
            return;
        }

        mostrarCarregamento(true);

        try {
            const resposta = await fetch(
                "https://deanw.app.n8n.cloud/webhook/Fundo-Magico",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ descricao }),
                }
            );

            const texto = await resposta.text();
            console.log("RETORNO BRUTO N8N:", texto);

            // Remove markdown caso a IA retorne ```json
            const textoLimpo = texto
                .replace(/```json/g, "")
                .replace(/```/g, "")
                .trim();

            const dados = JSON.parse(textoLimpo);
            console.log("JSON PARSEADO:", dados);

            if (codigoHtml) {
                codigoHtml.textContent = dados.html || "HTML não retornado.";
            }

            if (codigoCss) {
                codigoCss.textContent = dados.css || "CSS não retornado.";
            }

            if (secaoPreview) {
                secaoPreview.style.display = "block";
                secaoPreview.innerHTML = dados.html || "";
            }

            // Remove CSS anterior antes de aplicar novo
            let tagEstilo = document.getElementById("estilo-dinamico");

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
            console.error("Erro ao enviar a requisição:", error);

            if (codigoHtml) {
                codigoHtml.textContent =
                    "Ocorreu um erro ao gerar o background.";
            }

            if (codigoCss) {
                codigoCss.textContent =
                    "Erro ao gerar o estilo CSS.";
            }

            if (secaoPreview) {
                secaoPreview.style.display = "none";
            }

        } finally {
            mostrarCarregamento(false);
        }
    });

    function mostrarCarregamento(estaCarregando) {
        if (!botaoEnviar || !textoBotao) return;

        if (estaCarregando) {
            textoBotao.textContent = "Gerando background";
            botaoEnviar.classList.add("is-loading");
            botaoEnviar.disabled = true;
        } else {
            textoBotao.textContent = "Gerar Background";
            botaoEnviar.classList.remove("is-loading");
            botaoEnviar.disabled = false;
        }
    }
});