import type { Tarefa } from "../../models/Taks"
import { useState}  from "react";
import type { SubmitEvent } from "react";

function TaskForumlario(){
    const [titulo,setTitulo] = useState("");//responsabilidade do salvar        

    const [tarefas, setTarefas] = useState<Tarefa[]>([]);
    function adicionarTarefa(tarefa: Tarefa){
        setTarefas(a =>[...a, tarefa])
    }
    function salvarTarefa(envento: React.SubmitEvent<HTMLFormElement>){
        envento.preventDefault();
        const tarefa: Tarefa = {
            id: tarefas.length + 1,
            titulo : titulo,
            status: "pendente"
        }
        adicionarTarefa(tarefa);
    }
    return(
        <section>
            <h2>Nova tarefa</h2>

            <form onSubmit={salvarTarefa}>
                <label >Título da tarefa</label>
                <input type="text" value={titulo} onChange={(evento) => setTitulo(evento.target.value)}></input>
                <button type="submit">Salvar</button>
            </form>
        </section>
    )
}
export default TaskForumlario