 // 1. Mapeia os elementos do HTML
    const btnBuscar = document.querySelector('#btnCadastrar');
    const inputCep = document.querySelector('#cep');
    const displayResultado = document.querySelector('#resultado');

    // 2. Cria a função que busca o CEP
    async function buscarCep() {
        const cep = inputCep.value.replace(/\D/g, ''); // Remove traços ou pontos
        
        if (cep.length !== 8) {
            alert('Por favor, digite um CEP válido com 8 dígitos.');
            return;
        }

        try {
            // Faz a requisição para a API
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const data = await response.json();

            if (data.erro) {
                displayResultado.innerHTML = "CEP não encontrado.";
            } else {
                // 3. Exibe os dados na tela
                displayResultado.innerHTML = `
                    Logradouro: ${data.logradouro}<br>
                    Bairro: ${data.bairro}<br>
                    Cidade: ${data.localidade} - ${data.uf}
                `;
            }
        } catch (error) {
            console.error('Erro ao buscar CEP:', error);
            alert('Erro ao consultar o serviço.');
        }
    }

    // 4. Adiciona o evento de clique ao botão
    btnBuscar.addEventListener('click', buscarCep);
