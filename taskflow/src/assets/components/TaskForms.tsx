import type { Tarefa } from "../../models/Taks"
import { useState}  from "react";
import type { SubmitEvent } from "react";

 interface contratoTaskPage{
        salvarTarefa: (titulo: string) => void;
        listaDeTarefas : Tarefa[];
    }

function TaskFormulario({salvarTarefa, listaDeTarefas}:contratoTaskPage){
    const [titulo,setTitulo] = useState("");//responsabilidade do salvar
    function salvarInput(evento: React.SubmitEvent<HTMLFormElement>){
        evento.preventDefault();
        salvarTarefa(titulo);
        setTitulo("");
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
                        <strong>{tarefa.titulo}</strong> - Status: {tarefa.status}
                    </li>))
                    }
            </ul>
        </section>
    )
}
export default TaskFormulario