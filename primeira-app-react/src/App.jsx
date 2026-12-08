import Header from './components/Header.jsx'
import Card from './components/Card.jsx'
import Lista from './components/Lista.jsx'
import Footer from './components/Footer.jsx'

const conceitos = ['JSX', 'Componentes', 'Props', 'Listas com map()']

function App() {
  return (
    <>
      <Header titulo="Minha primeira aplicação React" />
      <main>
        <Card titulo="React" descricao="Biblioteca para criar interfaces com componentes." />
        <Card titulo="Vite" descricao="Ferramenta que cria e executa o projeto rapidamente." />
        <h2>O que pratiquei</h2>
        <Lista itens={conceitos} />
      </main>
      <Footer texto="Atividade de Engenharia de Software" />
    </>
  )
}

export default App
