import express from 'express';

const host = '0.0.0.0';
const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Cadastro de Livros</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f4f4f4;
                    padding: 20px;
                }
                .container {
                    max-width: 600px;
                    margin: 0 auto;
                    background: white;
                    padding: 40px;
                    border-radius: 8px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                h1 {
                    color: #333;
                    margin-bottom: 30px;
                    text-align: center;
                }
                .form-group {
                    margin-bottom: 20px;
                }
                label {
                    display: block;
                    margin-bottom: 5px;
                    color: #555;
                    font-weight: bold;
                }
                input, select, textarea {
                    width: 100%;
                    padding: 10px;
                    border: 1px solid #ddd;
                    border-radius: 4px;
                    font-size: 14px;
                }
                textarea {
                    resize: vertical;
                    min-height: 100px;
                }
                button {
                    width: 100%;
                    padding: 12px;
                    background-color: #007bff;
                    color: white;
                    border: none;
                    border-radius: 4px;
                    font-size: 16px;
                    cursor: pointer;
                    margin-top: 10px;
                }
                button:hover {
                    background-color: #0056b3;
                }
                .required {
                    color: red;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Cadastro de Livros</h1>
                <form action="/cadastrar" method="POST">
                    <div class="form-group">
                        <label>Titulo <span class="required">*</span></label>
                        <input type="text" name="titulo" required>
                    </div>

                    <div class="form-group">
                        <label>Autor <span class="required">*</span></label>
                        <input type="text" name="autor" required>
                    </div>

                    <div class="form-group">
                        <label>ISBN</label>
                        <input type="text" name="isbn" placeholder="978-3-16-148410-0">
                    </div>

                    <div class="form-group">
                        <label>Editora <span class="required">*</span></label>
                        <input type="text" name="editora" required>
                    </div>

                    <div class="form-group">
                        <label>Ano de Publicacao <span class="required">*</span></label>
                        <input type="number" name="ano" min="1000" max="2025" required>
                    </div>

                    <div class="form-group">
                        <label>Numero de Paginas</label>
                        <input type="number" name="paginas" min="1">
                    </div>

                    <div class="form-group">
                        <label>Genero <span class="required">*</span></label>
                        <select name="genero" required>
                            <option value="">Selecione um genero</option>
                            <option value="Ficcao">Ficcao</option>
                            <option value="Nao-Ficcao">Nao-Ficcao</option>
                            <option value="Romance">Romance</option>
                            <option value="Suspense">Suspense</option>
                            <option value="Biografia">Biografia</option>
                            <option value="Tecnico">Tecnico</option>
                            <option value="Autoajuda">Autoajuda</option>
                            <option value="Outro">Outro</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Idioma <span class="required">*</span></label>
                        <select name="idioma" required>
                            <option value="">Selecione um idioma</option>
                            <option value="Portugues">Portugues</option>
                            <option value="Ingles">Ingles</option>
                            <option value="Espanhol">Espanhol</option>
                            <option value="Frances">Frances</option>
                            <option value="Outro">Outro</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Sinopse</label>
                        <textarea name="sinopse" placeholder="Breve descricao do livro"></textarea>
                    </div>

                    <button type="submit">Cadastrar Livro</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

app.post('/cadastrar', (req, res) => {
    const { titulo, autor, isbn, editora, ano, paginas, genero, idioma, sinopse } = req.body;
    
    const erros = [];
    
    if (!titulo || titulo.trim() === '') {
        erros.push('O titulo e obrigatorio');
    }
    
    if (!autor || autor.trim() === '') {
        erros.push('O autor e obrigatorio');
    }
    
    if (!editora || editora.trim() === '') {
        erros.push('A editora e obrigatoria');
    }
    
    const anoNum = parseInt(ano);
    if (!ano || isNaN(anoNum) || anoNum < 1000 || anoNum > 2025) {
        erros.push('O ano de publicacao deve ser valido (entre 1000 e 2025)');
    }
    
    if (!genero || genero === '') {
        erros.push('O genero e obrigatorio');
    }
    
    if (!idioma || idioma === '') {
        erros.push('O idioma e obrigatorio');
    }
    
    if (erros.length > 0) {
        res.send(`
            <!DOCTYPE html>
            <html lang="pt-BR">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Erro no Cadastro</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    body {
                        font-family: Arial, sans-serif;
                        background-color: #f4f4f4;
                        padding: 20px;
                    }
                    .container {
                        max-width: 600px;
                        margin: 0 auto;
                        background: white;
                        padding: 40px;
                        border-radius: 8px;
                        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                    }
                    h1 {
                        color: #d32f2f;
                        margin-bottom: 20px;
                        text-align: center;
                    }
                    .error-box {
                        background: #ffebee;
                        padding: 20px;
                        border-radius: 5px;
                        border-left: 4px solid #d32f2f;
                        margin: 20px 0;
                    }
                    ul {
                        margin-left: 20px;
                        line-height: 2;
                    }
                    .back-button {
                        display: block;
                        text-align: center;
                        margin: 30px auto;
                        padding: 12px 30px;
                        background: #007bff;
                        color: white;
                        text-decoration: none;
                        border-radius: 5px;
                        width: fit-content;
                    }
                    .back-button:hover {
                        background: #0056b3;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>Erro no Cadastro</h1>
                    <div class="error-box">
                        <h3>Nao foi possivel cadastrar o livro. Erros encontrados:</h3>
                        <ul>
                            ${erros.map(erro => `<li>${erro}</li>`).join('')}
                        </ul>
                    </div>
                    <a href="/" class="back-button">Voltar ao formulario</a>
                </div>
            </body>
            </html>
        `);
        return;
    }
    
    res.send(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Livro Cadastrado</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f4f4f4;
                    padding: 20px;
                }
                .container {
                    max-width: 700px;
                    margin: 0 auto;
                    background: white;
                    padding: 40px;
                    border-radius: 8px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                h1 {
                    color: #28a745;
                    margin-bottom: 30px;
                    text-align: center;
                }
                .success-box {
                    background: #d4edda;
                    padding: 15px;
                    border-radius: 5px;
                    border-left: 4px solid #28a745;
                    margin-bottom: 30px;
                    text-align: center;
                    color: #155724;
                }
                .info-card {
                    background: #f8f9fa;
                    padding: 25px;
                    border-radius: 5px;
                    margin: 20px 0;
                }
                .info-row {
                    display: flex;
                    padding: 10px 0;
                    border-bottom: 1px solid #e0e0e0;
                }
                .info-row:last-child {
                    border-bottom: none;
                }
                .info-label {
                    font-weight: bold;
                    color: #555;
                    width: 180px;
                    flex-shrink: 0;
                }
                .info-value {
                    color: #333;
                    flex-grow: 1;
                }
                .back-button {
                    display: block;
                    text-align: center;
                    margin: 30px auto 0;
                    padding: 12px 30px;
                    background: #007bff;
                    color: white;
                    text-decoration: none;
                    border-radius: 5px;
                    width: fit-content;
                }
                .back-button:hover {
                    background: #0056b3;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Livro Cadastrado com Sucesso</h1>
                
                <div class="success-box">
                    <p>O livro foi cadastrado com sucesso no sistema!</p>
                </div>
                
                <div class="info-card">
                    <h3 style="margin-top: 0; margin-bottom: 15px;">Dados do Livro</h3>
                    <div class="info-row">
                        <span class="info-label">Titulo:</span>
                        <span class="info-value">${titulo}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Autor:</span>
                        <span class="info-value">${autor}</span>
                    </div>
                    ${isbn ? `
                    <div class="info-row">
                        <span class="info-label">ISBN:</span>
                        <span class="info-value">${isbn}</span>
                    </div>` : ''}
                    <div class="info-row">
                        <span class="info-label">Editora:</span>
                        <span class="info-value">${editora}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Ano de Publicacao:</span>
                        <span class="info-value">${ano}</span>
                    </div>
                    ${paginas ? `
                    <div class="info-row">
                        <span class="info-label">Numero de Paginas:</span>
                        <span class="info-value">${paginas}</span>
                    </div>` : ''}
                    <div class="info-row">
                        <span class="info-label">Genero:</span>
                        <span class="info-value">${genero}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Idioma:</span>
                        <span class="info-value">${idioma}</span>
                    </div>
                    ${sinopse ? `
                    <div class="info-row">
                        <span class="info-label">Sinopse:</span>
                        <span class="info-value">${sinopse}</span>
                    </div>` : ''}
                </div>
                
                <a href="/" class="back-button">Cadastrar novo livro</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(port, host, () => {
    console.log(`Servidor rodando em http://${host}:${port}`);
});

export default app;