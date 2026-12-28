import type { Tarefa } from "../../models/Taks"
import React, {useState} from 'react'
import TaskFormulario from "./TaskForms"
import TaskStats  from "./TaskStats";
function TaskPage(){
    const [aberto, setAbrir] = useState<boolean>(false);
    function abrirForms(){
        setAbrir(true);
    }
    const [tarefas, setTarefa] = useState<Tarefa[]>([])
    function adicionarTarefa(tarefa: Tarefa){
        setTarefa(entrada => [...entrada, tarefa])//spread operator
    }
    function salvarTarefa(titulo: string){
        const tarefa: Tarefa = {
            id : tarefas.length + 1,
            titulo : titulo,
            status : "pendente"
        }
        adicionarTarefa(tarefa);
        console.log("passou aqui")
    }
    return(
        <div>
        <TaskStats abrirForms={abrirForms} listaDetarefas = {tarefas}/>
        {aberto && <TaskFormulario salvarTarefa = {salvarTarefa} listaDeTarefas = {tarefas}/>}
        </div>
    )
}
 export default TaskPage;