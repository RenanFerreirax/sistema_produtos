const app = require('./src/app') // Importando o app
const PORT = 3000

app.listen(PORT,() => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})

// ARQUIVO DE PONTO DE ENTRADA DO NOSSO PROJETO