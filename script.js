// Busca o endereço pelo CEP ao sair do campo
document.getElementById("cep").addEventListener("blur", function () {
    const cep = this.value.replace(/\D/g, "");

    if (cep.length !== 8) return;

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {
            if (data.erro) {
                alert("CEP não encontrado. Verifique e tente novamente.");
                return;
            }

            document.getElementById("rua").value = data.logradouro;
            document.getElementById("bairro").value = data.bairro;
            document.getElementById("cidade").value = data.localidade;
            document.getElementById("estado").value = data.uf;
        })
        .catch(() => {
            alert("Erro ao buscar o CEP. Verifique sua conexão.");
        });
});

// Formata o CEP automaticamente enquanto digita
document.getElementById("cep").addEventListener("input", function () {
    let valor = this.value.replace(/\D/g, ""); // remove tudo que não é número
    if (valor.length > 5) {
        valor = valor.slice(0, 5) + "-" + valor.slice(5, 8);
    }
    this.value = valor;
});
// Envia o formulário e exibe resumo

document.getElementById("addressForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const cep = document.getElementById("cep").value;
    const rua = document.getElementById("rua").value;
    const numero = document.getElementById("numero").value;
    const bairro = document.getElementById("bairro").value;
    const cidade = document.getElementById("cidade").value;
    const estado = document.getElementById("estado").value;

    const mensagem = document.getElementById("mensagem");

    mensagem.innerHTML = `
        ✅ <strong>Endereço enviado com sucesso!</strong><br><br>
        <strong>Nome:</strong> ${nome}<br>
        <strong>CEP:</strong> ${cep}<br>
        <strong>Rua:</strong> ${rua}, ${numero}<br>
        <strong>Bairro:</strong> ${bairro || "Não informado"}<br>
        <strong>Cidade:</strong> ${cidade} - ${estado}
    `;
});