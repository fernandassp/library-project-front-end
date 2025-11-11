const api = "http://localhost:8080";

document.addEventListener('DOMContentLoaded', function () {

    var contentBooks = document.getElementById("contentBooks");
    var contentUsers = document.getElementById("contentUsers");

    console.log('Iniciando requisição para:', api + "/books");

    fetch(api + "/books", {
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        }
    }).then(res => {
        console.log('Resposta recebida:', res);
        console.log('Status:', res.status);
        //console.log('Headers:', res.headers);

        if (!res.ok) {
            throw new Error('Erro na requisição: ' + res.status);
        }
        return res.json();
    }).then(function (response) {
        console.log('Dados recebidos:', response);

        // A API retorna um objeto com 'elements' contendo o array de livros
        const data = response.elements || response;
        console.log('Array de livros:', data);
        console.log('Quantidade de livros:', data.length);

        contentBooks.innerHTML = ''; // Limpa o conteúdo inicial

        if (!data || data.length === 0) {
            contentBooks.innerHTML = '<p class="text-center">Nenhum livro encontrado.</p>';
            return;
        }

        for (let i = 0; i < data.length; i++) {
            let bookDiv = document.createElement("div");
            bookDiv.classList.add("book");

            if (data[i].available === true) {
                var availability = '<p class="text-success">Available</p>';
            }
            else {
                availability = '<p class="text-danger">Not Available</p>';
            }

            bookDiv.innerHTML = `
                    <h4 class="mb-3">${data[i].title}</h4>
                    <p>ID: ${data[i].id}</p>
                    <p>Author: ${data[i].author}</p>
                    <p>ISBN: ${data[i].isbn}</p>
                    ${availability}
                `;

            contentBooks.appendChild(bookDiv);
        }
    }).catch(error => {
        console.error('Erro completo:', error);
        console.error('Tipo do erro:', error.name);
        console.error('Mensagem:', error.message);

        contentBooks.innerHTML = `
                <div class="alert alert-danger text-center" role="alert">
                    <h4>Erro ao carregar livros</h4>
                    <p><strong>Erro:</strong> ${error.message}</p>
                    <hr>
                    <p class="mb-0">
                        <strong>Possíveis soluções:</strong><br>
                        1. Verifique se o servidor está rodando em http://localhost:8080<br>
                        2. Configure CORS no backend (veja o console para instruções)
                    </p>
                </div>
            `;

        console.log('%c========================================', 'color: red; font-weight: bold');
        console.log('%cComo resolver CORS no Spring Boot:', 'color: orange; font-weight: bold');
        console.log('%c========================================', 'color: red; font-weight: bold');
        console.log('Adicione @CrossOrigin no seu Controller:');
        console.log('');
        console.log('@RestController');
        console.log('@CrossOrigin(origins = "*")');
        console.log('public class BookController {');
        console.log('    // seu código...');
        console.log('}');
    });


    fetch(api + "/users", {
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        }
    }).then(res => {
        console.log('Resposta recebida:', res);
        console.log('Status:', res.status);

        if (!res.ok) {
            throw new Error('Erro na requisição: ' + res.status);
        }
        return res.json();
    }).then(function (response) {
        console.log('Dados recebidos:', response);
        const data = response.elements || response;
        console.log('Array de usuários:', data);
        console.log('Quantidade de usuários:', data.length);
        contentUsers.innerHTML = '';

        if (!data || data.length === 0) {
            contentUsers.innerHTML = '<p class="text-center">Nenhum usuário encontrado.</p>';
            return;
        }

        for (let i = 0; i < data.length; i++) {
            let userDiv = document.createElement("div");
            userDiv.classList.add("user");

            userDiv.innerHTML = `
                    <h4 class="mb-3">${data[i].name}</h4>
                    <p>ID: ${data[i].id}</p>
                    <p>E-mail: ${data[i].email}</p>
                    <p>Role: ${data[i].role}</p>
                `;

            contentUsers.appendChild(userDiv);
        }
    })

    fetch(api + "/loans", {
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        }
    }).then(res => {
        console.log('Resposta recebida:', res);
        console.log('Status:', res.status);
        if (!res.ok) {
            throw new Error('Erro na requisição: ' + res.status);
        }
        return res.json();
    }).then(function (response) {
        console.log('Dados recebidos:', response);
        const data = response.elements || response;
        console.log('Array de empréstimos:', data);
        console.log('Quantidade de empréstimos:', data.length);
        var contentLoans = document.getElementById("contentLoans");
        contentLoans.innerHTML = '';
        if (!data || data.length === 0) {
            contentLoans.innerHTML = '<p class="text-center p-3">Nenhum empréstimo ativo.</p>';
            return;
        }

        let hasActiveLoans = false;

        for (let i = 0; i < data.length; i++) {

            if (data[i].status != "RETURNED") {

                let loanDiv = document.createElement("div");
                loanDiv.classList.add("loan");

                loanDiv.innerHTML = `
                <h4>ID: ${data[i].id}</h4>
                <p>User: ${data[i].user.name}</p>
                <p>Book: ${data[i].book.title}</p>
                <p>Loan Date: ${data[i].loanDate}</p>
                <p>Return Date: ${data[i].returnDate}</p>
                <p>Status: ${data[i].status}</p>
                `;

                let btnLoan = document.createElement("button");

                if (data[i].status == "REQUESTED") {
                    btnLoan.innerHTML = "Approve Loan";
                    btnLoan.classList.add("btnApprove");
                    btnLoan.addEventListener('click', function () {
                        approveLoan(data[i].id);
                    });
                }
                else if (data[i].status == "APPROVED") {
                    btnLoan.innerHTML = "Register withdrawal";
                    btnLoan.classList.add("btnWithdrawal");
                    btnLoan.addEventListener('click', function () {
                        registerWithdrawal(data[i].id);
                    });
                }
                else if (data[i].status == "IN_PROGRESS") {
                    btnLoan.innerHTML = "Register return";
                    btnLoan.classList.add("btnReturn");
                    btnLoan.addEventListener('click', function () {
                        registerReturn(data[i].id);
                    });
                }

                loanDiv.appendChild(btnLoan);
                contentLoans.appendChild(loanDiv);

                hasActiveLoans = true;
            }
        }
        if (!hasActiveLoans) {
            contentLoans.innerHTML = '<p class="text-center p-3">Nenhum empréstimo ativo.</p>';
        }
    })

    // ------

    addBookBtn = document.getElementById("addBookBtn");
    addBookBtn.addEventListener('click', function () {
        const title = prompt("Enter book title:");
        if (title === null || title.trim() === "") {
            alert("Title is required.");
            return;
        }
        const author = prompt("Enter book author:");
        if (author === null || author.trim() === "") {
            alert("Author is required.");
            return;
        }
        const isbn = prompt("Enter book ISBN:");
        if (isbn === null || isbn.trim() === "") {
            alert("ISBN is required.");
            return;
        }
        if (isbn.length != 13) { //  **
            alert("ISBN must be 13 characters long.");
            return;
        }
        const bookData = {
            title: title,
            author: author,
            isbn: isbn,
            availability: true
        };
        addBook(bookData);
    });

    addUserBtn = document.getElementById("addUserBtn");
    addUserBtn.addEventListener('click', function () {
        const name = prompt("Enter user name:");
        if (name === null || name.trim() === "") {
            alert("Name is required.");
            return;
        }
        const email = prompt("Enter user email:");
        if (email === null || email.trim() === "") {
            alert("Email is required.");
            return;
        }
        const password = prompt("Enter user password:");
        if (password === null || password.trim() === "") {
            alert("Password is required.");
            return;
        }
        const role = prompt("Enter user role:");
        if (role === null || role.trim() === "") {
            alert("Role is required.");
            return;
        }
        const userData = {
            name: name,
            email: email,
            password: password,
            role: role
        };
        addUser(userData);
    });

    requestLoanBtn = document.getElementById("requestLoanBtn");
    requestLoanBtn.addEventListener('click', function () {
        const userId = prompt("Enter user ID:");
        if (userId === null || userId.trim() === "") {
            alert("User ID is required.");
            return;
        }
        const bookId = prompt("Enter book ID:");
        if (bookId === null || bookId.trim() === "") {
            alert("Book ID is required.");
            return;
        }
        const loanData = {
            userId: userId,
            bookId: bookId
        };
        requestLoan(loanData);
    });

    function addBook(bookData) {
        fetch(api + "/books", {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bookData) 
        }).then(res => {
           if (res.status == 400) {
                alert('Dados informados inválidos.');
            }
            return res.json();
        }).then(function (response) {
             if (response.status !== 400) {
                alert('Livro adicionado com sucesso!');
                window.location.reload();
            }
        })
    }

    function addUser(userData) {
        fetch(api + "/users", {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        }).then(res => {
            if (res.status == 400) {
                alert('Dados informados inválidos.');
            }
            return res.json();
        }).then(function (response) {
            if (response.status !== 400) {
                alert('Usuário adicionado com sucesso!');
                window.location.reload();
            }

        });
    }

    function requestLoan(loanData) {
        fetch(api + "/loans", {
            method: 'POST',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(loanData)
        }).then(res => {
            return res.json();
        }).then(function (response) {
            if (response.status == "REQUESTED") {
                alert('Empréstimo solicitado com sucesso!');
                window.location.reload();
            }
            if (response.status == 400) {
                alert('Dados informados inválidos.');
            }

            if (response.code == 400) {
                alert('Livro indisponível para empréstimo no momento.');
            }
            else if (response.code == 404) {
                alert('Usuário ou livro não encontrado.');
            }

        }).catch(function (error) {
            alert("Erro ao solicitar empréstimo: " + error.message);
        });
    }

    function approveLoan(loanId) {
        fetch(api + "/loans" + "/approve/" + loanId, {
            method: 'PATCH',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            }
        }).then(res => {
            if (!res.ok) {
                console.log('Erro ao aprovar empréstimo:', res.status);
            }
            return res.json();
        }).then(function (response) {
            alert('Empréstimo aprovado com sucesso!');
            window.location.reload();
        })
    }

    function registerWithdrawal(loanId) {
        fetch(api + "/loans" + "/withdraw/" + loanId, {
            method: 'PATCH',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            }
        }).then(res => {
            if (!res.ok) {
                console.log('Erro ao retirar livro:', res.status);
            }
            return res.json();
        }).then(function (response) {
            alert('Retirada do livro feita com sucesso!');
            window.location.reload();
        })
    }

    function registerReturn(loanId) {
        fetch(api + "/loans" + "/return/" + loanId, {
            method: 'PATCH',
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            }
        }).then(res => {
            if (!res.ok) {
                console.log('Erro ao devolver livro:', res.status);
            }
            return res.json();
        }).then(function (response) {
            alert('Livro devolvido com sucesso!');
            window.location.reload();
        })
    }


    // pesquisa
    const barraPesquisa = document.getElementById("barraPesquisa");

    function buscarLivros(searchTerm) {

        // Constrói a URL com o parâmetro search
        const url = api + "/books?search=" + encodeURIComponent(searchTerm);

        fetch(url, {
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            }
        }).then(res => {
            if (!res.ok) {
                throw new Error('Erro na requisição: ' + res.status);
            }
            return res.json();
        }).then(function (response) {
            const data = response.elements || response;

            contentBooks.innerHTML = '';

            if (!data || data.length === 0) {
                contentBooks.innerHTML = '<p class="text-center p-3">Nenhum livro encontrado.</p>';
                return;
            }

            for (let i = 0; i < data.length; i++) {
                let bookDiv = document.createElement("div");
                bookDiv.classList.add("book");

                if (data[i].available === true) {
                    var availability = '<p class="text-success">Available</p>';
                }
                else {
                    availability = '<p class="text-danger">Not Available</p>';
                }

                bookDiv.innerHTML = `
                    <h4 class="mb-3">${data[i].title}</h4>
                    <p>ID: ${data[i].id}</p>
                    <p>Author: ${data[i].author}</p>
                    <p>ISBN: ${data[i].isbn}</p>
                    ${availability}
                `;

                contentBooks.appendChild(bookDiv);
            }
        }).catch(error => {
            console.error('Erro ao buscar livros:', error);
            contentBooks.innerHTML = '<p class="text-danger text-center">Erro ao buscar livros.</p>';
        });
    }

    function buscarUsuarios(searchTerm) {

        // Constrói a URL com o parâmetro search
        const url = api + "/users?search=" + encodeURIComponent(searchTerm);

        fetch(url, {
            mode: 'cors',
            headers: {
                'Content-Type': 'application/json',
            }
        }).then(res => {
            if (!res.ok) {
                throw new Error('Erro na requisição: ' + res.status);
            }
            return res.json();
        }).then(function (response) {
            const data = response.elements || response;

            contentUsers.innerHTML = '';

            if (!data || data.length === 0) {
                contentUsers.innerHTML = '<p class="text-center p-3">Nenhum usuário encontrado.</p>';
                return;
            }

            for (let i = 0; i < data.length; i++) {
                let userDiv = document.createElement("div");
                userDiv.classList.add("user");

                userDiv.innerHTML = `
                    <h4 class="mb-3">${data[i].name}</h4>
                    <p>ID: ${data[i].id}</p>
                    <p>E-mail: ${data[i].email}</p>
                    <p>Role: ${data[i].role}</p>
                `;

                contentUsers.appendChild(userDiv);
            }
        }).catch(error => {
            console.error('Erro ao buscar usuários:', error);
            contentUsers.innerHTML = '<p class="text-danger text-center">Erro ao buscar usuários.</p>';
        });
    }

    if (barraPesquisa) {
        barraPesquisa.addEventListener('input', function () {

            const searchTerm = barraPesquisa.value.trim();

            if (searchTerm === '') {
                // se a busca estiver vazia, recarrega a página para mostrar tudo
                window.location.reload();
            } else {

                buscarLivros(searchTerm);
                buscarUsuarios(searchTerm);
            }
        });

        barraPesquisa.addEventListener('click', function () {
            const btnLimpar = document.createElement("button");
            btnLimpar.innerHTML = "Limpar Pesquisa";
            btnLimpar.addEventListener('click', function () {
                limparPesquisa();
            });
            searchBox = document.getElementById("searchBox");
            searchBox.appendChild(btnLimpar);
        })
    }

    function limparPesquisa() {
        barraPesquisa.value = '';
        window.location.reload();
    }

    // alterar para: ao criar um empréstimo, informar o nome do user e titulo do livro ao invés dos IDs

}); 