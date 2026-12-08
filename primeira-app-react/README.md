# Primeira aplicação React

Projeto criado com Vite, com os componentes Header, Card, Lista e Footer.

## Como executar

```bash
npm install
npm run dev
```

## Reflexão

**Qual a diferença entre a abordagem imperativa e a declarativa?**

Na abordagem imperativa (JavaScript puro), eu digo passo a passo como mudar a tela: buscar o elemento, criar outro, alterar o texto e adicioná-lo ao DOM. Na declarativa (React), eu descrevo como a tela deve ficar de acordo com os dados, e o React faz as alterações necessárias.

**Por que o Virtual DOM otimiza a performance?**

O Virtual DOM é uma representação da interface em memória. Quando os dados mudam, o React cria uma nova versão, compara com a anterior e atualiza no DOM real apenas o que mudou. Isso evita alterações desnecessárias no DOM, que podem ser custosas. Ele não é automaticamente mais rápido que um código manual bem otimizado, mas entrega boa performance sem que eu precise controlar cada atualização.
