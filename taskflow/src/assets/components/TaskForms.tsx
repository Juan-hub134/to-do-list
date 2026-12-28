import type { Tarefa } from "../../models/Taks"
import { useState}  from "react";
import type { SubmitEvent } from "react";

 interface contratoTaskPage{
        salvarTarefa: (titulo: string) => void;
        listaDeTarefas : Tarefa[];
        alternarStatus : (id: number) => void;
    }

function TaskFormulario({salvarTarefa, listaDeTarefas, alternarStatus}:contratoTaskPage){
    const [titulo,setTitulo] = useState("");//responsabilidade do salvar
    function salvarInput(evento: React.SubmitEvent<HTMLFormElement>){
        evento.preventDefault();
        salvarTarefa(titulo);
        setTitulo("");
    } 
    function checkbox(evento: React.ChangeEvent<HTMLInputElement>){

    }
    return(
        <section>
            <h2>Nova tarefa</h2>
            <form onSubmit={salvarInput}>
                <label >Título da tarefa</label>
                <input type="text" value={titulo} onChange={(evento) => setTitulo(evento.target.value)}></input>
                <button type="submit">Salvar</button>
            </form>
            <ul>
                {listaDeTarefas.map((tarefa) =>(
                    <li key={tarefa.id}>
                      <input type="checkbox"
                      checked={tarefa.status == "pedente"}
                      onChange={() => alternarStatus(tarefa.id)}
                      /> <strong>{tarefa.titulo}</strong> - Status: {tarefa.status}
                    </li>))
                    }
            </ul>
        </section>
    )
}
export default TaskFormulario