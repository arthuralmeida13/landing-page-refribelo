window.BuscaCatalogo = {
    normalizar(texto) {
        return String(texto || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    },

    bateComBusca(textoAlvo, termoBusca) {
        const termo = this.normalizar(termoBusca);
        if (!termo) return true;
        const palavras = termo.split(/\s+/);
        const alvo = this.normalizar(textoAlvo);
        return palavras.every((palavra) => alvo.includes(palavra));
    },

    vincularLimpar(input, botaoLimpar, aoAlterar) {
        if (!input || !botaoLimpar) return;

        const atualizar = () => {
            botaoLimpar.classList.toggle("visivel", input.value.length > 0);
            aoAlterar();
        };

        input.addEventListener("input", atualizar);
        botaoLimpar.addEventListener("click", () => {
            input.value = "";
            atualizar();
            input.focus();
        });
    }
};