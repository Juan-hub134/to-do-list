import { Tarefa } from "../../models/Taks"
import { useState}  from "react";
import type { SubmitEvent } from "react";

function TaskForumlario(){
    const [titulo,setTitulo] = useState("");
    let id: number = 1;

    let listaDeTarefas : Array<Tarefa> = [];
    function adicionarListaDeTarefas(tarefa: Tarefa){
        listaDeTarefas.push(tarefa)
        console.log("aaaaaaaaaaaaaa")
        console.log(listaDeTarefas)
    }
    function salvarTarefa(envento: React.SubmitEvent<HTMLFormElement>){
        envento.preventDefault();
        id += 1
        const status = "pedente"
        const tarefa = new Tarefa(id, titulo, status)
        adicionarListaDeTarefas(tarefa)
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