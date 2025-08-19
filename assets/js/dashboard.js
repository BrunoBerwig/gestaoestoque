// assets/js/dashboard.js

document.addEventListener('DOMContentLoaded', () => {
    // Verificação de autenticação
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = 'index.html';
        return;
    }

    const lancamentoForm = document.getElementById('lancamento-form');
    const lancamentosBody = document.getElementById('lancamentos-body');
    const logoutButton = document.getElementById('logout-button');
    const feedbackMessage = document.getElementById('feedback-message');

    logoutButton.addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn');
        window.location.href = 'index.html';
    });

    let lancamentos = JSON.parse(localStorage.getItem('lancamentos')) || [];

    function renderLancamentosTable() {
        lancamentosBody.innerHTML = '';
        lancamentos.forEach(lancamento => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${lancamento.data}</td>
                <td>${lancamento.tipo}</td>
                <td>${lancamento.descricao}</td>
                <td>${lancamento.produto}</td>
                <td>${lancamento.quantidade}</td>
            `;
            lancamentosBody.appendChild(row);
        });
    }

    function showFeedback(message, isSuccess) {
        feedbackMessage.textContent = message;
        feedbackMessage.style.display = 'block';
        feedbackMessage.style.opacity = '1';
        
        feedbackMessage.classList.remove('feedback-success', 'feedback-error');
        if (isSuccess) {
            feedbackMessage.classList.add('feedback-success');
        } else {
            feedbackMessage.classList.add('feedback-error');
        }

        setTimeout(() => {
            feedbackMessage.style.opacity = '0';
            setTimeout(() => {
                feedbackMessage.style.display = 'none';
            }, 500);
        }, 3000);
    }

    lancamentoForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const quantidade = parseInt(document.getElementById('quantidade-lancamento').value);
        const data = document.getElementById('data-lancamento').value;
        
        if (!data) {
            showFeedback('Por favor, preencha a data.', false);
            return;
        }

        if (isNaN(quantidade) || quantidade <= 0) {
            showFeedback('A quantidade deve ser um número inteiro e positivo.', false);
            return;
        }

        const novoLancamento = {
            data: data,
            tipo: document.getElementById('tipo-lancamento').value,
            descricao: document.getElementById('descricao-lancamento').value,
            produto: document.getElementById('produto-lancamento').value,
            quantidade: quantidade
        };

        lancamentos.push(novoLancamento);
        localStorage.setItem('lancamentos', JSON.stringify(lancamentos));
        renderLancamentosTable();
        lancamentoForm.reset();
        
        showFeedback('Lançamento adicionado com sucesso!', true);
    });

    renderLancamentosTable();
});