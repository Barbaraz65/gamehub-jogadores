const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');

const app = express();
const prisma = new PrismaClient();

app.use(express.json());
app.use(cors()); 

app.post('/jogadores', async (req, res) => {
  try {
    const { nome, jogo, plataforma, idade } = req.body;

    const novoJogador = await prisma.jogador.create({
      data: { 
        nick: nome, 
        jogo, 
        plataforma, 
        idade: parseInt(idade) 
      }
    });

    res.status(201).json(novoJogador);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao cadastrar no banco de dados' });
  }
});

app.get('/jogadores', async (req, res) => {
  try {
    const jogadores = await prisma.jogador.findMany();
    res.json(jogadores);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar jogadores' });
  }
});

app.delete('/jogadores/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.jogador.delete({ where: { id } });
    res.json({ message: 'Jogador removido' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar' });
  }
});


app.listen(3000, () => {
  console.log('🚀 Servidor rodando em http://localhost:3000');
});