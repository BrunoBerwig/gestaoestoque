document.addEventListener('DOMContentLoaded', () => {
    // Verificação de autenticação
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = 'index.html';
        return;
    }

    const estoqueBody = document.getElementById('estoque-body');
    const logoutButton = document.getElementById('logout-button');

    logoutButton.addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn');
        window.location.href = 'index.html';
    });
    
    function calcularEstoque() {
        const lancamentos = JSON.parse(localStorage.getItem('lancamentos')) || [];
        const estoque = {};

        const produtosUnicos = [...new Set(lancamentos.map(l => l.produto))];
        produtosUnicos.forEach(produto => {
            estoque[produto] = { entrada: 0, saida: 0, saldo: 0, situacao: '' };
        });

        lancamentos.forEach(lancamento => {
            const produto = lancamento.produto;
            const quantidade = lancamento.quantidade;

            if (lancamento.tipo === 'ENTRADA') {
                estoque[produto].entrada += quantidade;
            } else if (lancamento.tipo === 'SAIDA') {
                estoque[produto].saida += quantidade;
            }
        });

        for (const produto in estoque) {
            estoque[produto].saldo = estoque[produto].entrada - estoque[produto].saida;
            if (estoque[produto].saldo <= 5) {
                estoque[produto].situacao = 'COMPRAR';
            } else {
                estoque[produto].situacao = 'OK';
            }
        }
        
        return estoque;
    }

    function renderEstoqueTable() {
        const estoque = calcularEstoque();
        estoqueBody.innerHTML = '';

        for (const produto in estoque) {
            const item = estoque[produto];
            const situacaoClass = item.situacao === 'OK' ? 'situation-ok' : 'situation-buy';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${produto}</td>
                <td>${item.entrada}</td>
                <td>${item.saida}</td>
                <td>${item.saldo}</td>
                <td><span class="${situacaoClass}">${item.situacao}</span></td>
            `;
            estoqueBody.appendChild(row);
        }
    }

    renderEstoqueTable();
});