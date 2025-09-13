let meuArray = ['item1','item2','item3'];
        //let crudItems = [];
        //let idCounter = 1;

        //funcao tradicional
       /* function pegarValor(){
            //pega o valor contido no elemento
            const input = document.getElementById('meuInput');
            const valor = input.value;
            //mostra o resultado
            document.getElementById('resultado1').innerHTML = `voce digitou ${valor}`;

        }

        //funcao moderna
        const jogarValor = () => {
            const text = "Hallo world";
            const local = document.getElementById('resultado2');
            local.innerHTML = text;
        }

        function mostrarArray(){
            document.getElementById('resultado3').innerHTML = 'array atual: ' + JSON.stringify(meuArray);
        }
        function adicionarNoArray(){
            const novoItem = "Novo item" +(meuArray.length + 1);
            //push - iterador
            meuArray.push(novoItem);
            mostrarArray();
        }
        function minhaFuncao(){
            const msg = "Hallo";
            const local = document.getElementById('resultado4');
            local.innerHTML = msg;
        }
        document.getElementById('meuForm').addEventListener('submit', function(e){
            //impede que a pagina recarregue
            e.preventDefault();
            //pegar valor
            const valor = document.getElementById('inputForm').value;
            //fazer algo com o valor
            document.getElementById('resultado5').innerHTML = valor;
            //limpa o formulario
            document.getElementById('inputForm').value = '';
        });

        function mostrarLista(){
            const container = document.getElementById('minhaLista');
            let html = '';
            meuArray.forEach(function (item, index){
                html += '<div>'+item+'</div>';
            });
            container.innerHTML = html;
        }
        function adicionarItem(texto){
            const novoItem = {
                id: idCounter++,
                texto: texto

            }
            crudItems.push(novoItem);
            //funcao para ler
        function mostrarItens(){
            const container = document.getElementById('crudLista');
            if(crudItems.length === 0){
                container.innerHTML = '<p>vazio</p>';
                return;
            }
            let html = '';
            crudItems.forEach(function(item){
                html += `<div style="border: 1px solid #ddd; padding: 10px;">
                ${item.texto}
                <button onclick="removerItem(${item.id})">REMOVER</button>
                </div>
                `;
                })
            }

        function removerItem (id){
            const index = crudItems.findIndex(i => i.id === id);
            if(index !== -1){
                crudItems.splice(index, 1);
                mostrarLista();
                }
            }
        }
        document.addEventListener('DOMContentLoaded', function(){
            document.getElementById('crudForm').addEventListener('submit',function(e){
                e.preventDefault();
                //pegar valor
                const input = document.getElementById('itemInput');
                const valor = input.value.trim();
                //validar
                if(valor === ''){
                    alert('Digite algo');
                    return;
                }
                adicionarItem(valor);
                mostrarItens();
                input.value = '';
            });
            mostrarItens();
        })*/

        
            let livros = [];  // Array para armazenar os livros cadastrados
            let idCounter = 1;  // Contador para IDs dos livros
            
            // Função para adicionar um livro ao CRUD
            function adicionarLivro(titulo, autor, preco, genero, imagem) {
                const novoLivro = {
                    id: idCounter++,  // Atribui um ID único a cada livro
                    titulo: titulo,
                    autor: autor,
                    preco: preco,
                    genero: genero,
                    imagem: imagem
                };
                livros.push(novoLivro);  // Adiciona o novo livro ao array
                mostrarLivros();  // Atualiza a lista de livros exibida na tela
            }
            
            // Função para mostrar os livros no HTML
            function mostrarLivros() {
                const container = document.getElementById('livroLista');  // Container onde os livros serão exibidos
                if (livros.length === 0) {
                    container.innerHTML = '<p>Não há livros cadastrados.</p>';  // Mensagem caso não haja livros
                    return;
                }
                
                let html = '';  // Variável para armazenar o HTML gerado
                livros.forEach(function(livro) {
                    html += `
                        <div style="border: 1px solid #ddd; padding: 10px; margin-bottom: 10px;">
                            <img src="${livro.imagem}" alt="${livro.titulo}" style="width: 100px; height: 150px; float: left; margin-right: 15px;">
                            <div>
                                <strong>Título:</strong> ${livro.titulo}<br>
                                <strong>Autor:</strong> ${livro.autor}<br>
                                <strong>Preço:</strong> R$ ${livro.preco}<br>
                                <strong>Gênero:</strong> ${livro.genero}<br>
                                <button onclick="removerLivro(${livro.id})" style="margin-top: 10px;">REMOVER</button>
                            </div>
                        </div>
                    `;
                });
                container.innerHTML = html;  // Atualiza o conteúdo do container com os livros
            }
            
            // Função para remover um livro baseado no id
            function removerLivro(id) {
                const index = livros.findIndex(l => l.id === id);  // Encontra o livro pelo ID
                if (index !== -1) {
                    livros.splice(index, 1);  // Remove o livro do array
                    mostrarLivros();  // Atualiza a lista após remoção
                }
            }
            
            // Evento de submissão do formulário de cadastro de livro
            document.addEventListener('DOMContentLoaded', function() {
                // Evento para o formulário de adição de livro
                document.getElementById('livroForm').addEventListener('submit', function(e) {
                    e.preventDefault();  // Impede o envio padrão do formulário
                    const titulo = document.getElementById('titulo').value.trim();
                    const autor = document.getElementById('autor').value.trim();
                    const preco = parseFloat(document.getElementById('preco').value);
                    const genero = document.getElementById('genero').value.trim();
                    const imagem = document.getElementById('imagem').value.trim();
            
                    if (!titulo || !autor || !preco || !genero || !imagem) {
                        alert('Por favor, preencha todos os campos.');
                        return;
                    }
            
                    adicionarLivro(titulo, autor, preco, genero, imagem);  // Adiciona o livro ao array
                    document.getElementById('livroForm').reset();  // Limpa o formulário
                });
            
                mostrarLivros();  // Exibe os livros na tela ao carregar a página
            });
            

            
