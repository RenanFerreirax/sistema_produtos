const express = require('express') //importa o express(biblioteca) para a criação do servidor
const app = express() // a aplição express - nosso servidor

//const produtoRoutes = require('./routes/produtoRoutes')
// importa o arquivo de rotas do produto

app.use(express.json()) // Middleware que permite o servidor entender o  JSON no corpo da requisição.

//define uma rota do get para ser usada na raiz do projeto
app.get('/',(req,res) => {
    res.send('API de produtos funcionando')
})

module.exports = app // Exporta a aplicação para ser usada no server.js 