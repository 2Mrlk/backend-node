const express = require('express');
const app = express();

//rota principal
app.get('/', (req, res) =>{
    res.send('olá, este é o servidor com express 🤩');
})

//rota "sobre"
app.get('/sobre',(req,res) =>{
    res.send('página sobre');
});

//rota "produtos"
app.get('/produtos', (req,res) =>{
    res.send('lista de produtos');
});

//rota que retorna JSON (simula uma API)
app.get('/api/produtos', (req,res) =>{
    const produtos = [
        {id: 1,nome:'Mouse'},
        {id: 2,nome:'Teclado'}
    ];
    res.json(produtos);
})

//inicia o servidor na porta 3000
app.listen(3000, () =>{
    console.log('servidor rodando http://localhost:3000');
});
