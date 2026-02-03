import { useState } from "react"
import "./App.css"

export function App() {

  const [tarefa, setTarefa] = useState<string>("")
  const [tarefas, setTarefas] = useState<string[]>([])


  return (
    <>
      <div className="card">
        <input type="text" id="input-tarefa" onChange={(e) => setTarefa(e.target.value)} />
        <button onClick={() => {
          setTarefas(oldState => [...oldState, tarefa])
        }}> Adicionar Tarefa</button>
      </div>

      <ul>{
        tarefas.map( tarefa => (
          <li>{tarefa}</li>
        ))
      }
      </ul>
    </>
  )
}