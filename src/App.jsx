import './App.css'
import Lista from './componentes/Lista'

export default function App() {

  const meusItens = ['Python', 'Javascript', 'Java', 'C/C++', 'C#', 'SQL','Go(Goland)', 'Typecript', 'PHP','Rust']

  return (
    <div>
     
      <Lista itens = {meusItens}/>
      <Lista itens={[]}/>
    </div>
  )
}

