document.addEventListener('DOMContentLoaded', () => {

    // Lógica para a página de Login (login.html)
    if (window.location.pathname.endsWith('login.html')) {
        const loginForm = document.getElementById('login-form');
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        const errorMessage = document.getElementById('error-message');

        const USER = 'admin';
        const PASS = '1234';

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = usernameInput.value;
            const password = passwordInput.value;

            if (username === USER && password === PASS) {
                // Se o login for bem-sucedido, salva no localStorage e redireciona
                localStorage.setItem('isLoggedIn', 'true');
                window.location.href = 'index.html'; // Redireciona para a dashboard
            } else {
                errorMessage.textContent = 'Usuário ou senha inválidos.';
            }
        });
    }

    // Lógica para a página da Dashboard (index.html)
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        // Verifica se o usuário está logado antes de inicializar o app
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        if (isLoggedIn !== 'true') {
            window.location.href = 'login.html'; // Se não estiver, redireciona para o login
            return; // Interrompe a execução do script
        }
        
        // Se estiver logado, inicializa a aplicação
        const form = document.getElementById('product-form');
        const productNameInput = document.getElementById('product-name');
        const productQuantityInput = document.getElementById('product-quantity');
        const productPriceInput = document.getElementById('product-price');
        const stockBody = document.getElementById('stock-body');
        const submitButton = document.getElementById('submit-button');
        const productIdInput = document.getElementById('product-id');
        const logoutButton = document.getElementById('logout-button');

        let products = JSON.parse(localStorage.getItem('products')) || [];

        // Lógica para o botão de Sair
        logoutButton.addEventListener('click', () => {
            localStorage.removeItem('isLoggedIn'); // Remove a flag de login
            window.location.href = 'login.html'; // Redireciona para a tela de login
        });

        // Funções para a dashboard (as mesmas que já existiam)
        function renderTable() {
            stockBody.innerHTML = '';
            products.forEach(product => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${product.name}</td>
                    <td>${product.quantity}</td>
                    <td>R$ ${parseFloat(product.price).toFixed(2)}</td>
                    <td class="actions-buttons">
                        <button class="edit" onclick="editProduct(${product.id})">Editar</button>
                        <button class="delete" onclick="deleteProduct(${product.id})">Deletar</button>
                    </td>
                `;
                stockBody.appendChild(row);
            });
        }

        function saveToLocalStorage() {
            localStorage.setItem('products', JSON.stringify(products));
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = productNameInput.value.trim();
            const quantity = parseInt(productQuantityInput.value);
            const price = parseFloat(productPriceInput.value);
            const id = productIdInput.value ? parseInt(productIdInput.value) : Date.now();

            if (id === Date.now()) {
                const newProduct = { id, name, quantity, price };
                products.push(newProduct);
            } else {
                const productIndex = products.findIndex(p => p.id === id);
                if (productIndex !== -1) {
                    products[productIndex] = { id, name, quantity, price };
                }
            }
            
            saveToLocalStorage();
            renderTable();
            form.reset();
            productIdInput.value = '';
            submitButton.textContent = 'Adicionar Produto';
        });

        window.editProduct = function(id) {
            const productToEdit = products.find(p => p.id === id);
            if (productToEdit) {
                productNameInput.value = productToEdit.name;
                productQuantityInput.value = productToEdit.quantity;
                productPriceInput.value = productToEdit.price;
                productIdInput.value = productToEdit.id;
                submitButton.textContent = 'Atualizar Produto';
            }
        }

        window.deleteProduct = function(id) {
            if (confirm('Tem certeza que deseja deletar este produto?')) {
                products = products.filter(p => p.id !== id);
                saveToLocalStorage();
                renderTable();
            }
        }

        renderTable();
    }
});