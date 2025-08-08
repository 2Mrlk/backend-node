const express = require('express');
const app = express();

//Permitir receber dados em JSON
app.use(express.json());

//Simula um "Banco de dados"em memoria 
let produtos =[
    {id: 1, nome:"mouse"},
      {id: 1, nome:"teclado"}
];
//GET lista todos os produtos
app.get('/api/produtos',(req,res)=>{
    res.json(produtos);
});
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
