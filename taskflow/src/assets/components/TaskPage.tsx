import type { Tarefa } from "../../models/Taks"
import React, { useState } from 'react'
import TaskFormulario from "./TaskForms"
import TaskStats from "./TaskStats";
function TaskPage() {
    const [aberto, setAbrir] = useState<boolean>(false);
    function abrirForms() {
        setAbrir(true);
    }
    function fecharForms(){
        setAbrir(false);
    }
    const [tarefas, setTarefa] = useState<Tarefa[]>([]);
    function adicionarTarefa(tarefa: Tarefa) {
        setTarefa(entrada => [...entrada, tarefa])//spread operator
    }
    function salvarTarefa(titulo: string) {
        const tarefa: Tarefa = {
            id: tarefas.length + 1,
            titulo: titulo,
            status: "pendente"
        }
        adicionarTarefa(tarefa);
        console.log("passou aqui")
    }
    function alterarStatus(id: number) {
        const novaLista = [...tarefas];
        for (let i = 0; i < tarefas.length; i++) {
            if (id == tarefas[i].id) {
                novaLista[i]= {
                    ...tarefas[i],
                    status: "concluído"
                }
            }
        }
        setTarefa(novaLista)
    }
    function removerTarefa(id: number) {
        const listaComIdRemovido = tarefas.filter(tarefa => tarefa.id != id);
        setTarefa(listaComIdRemovido);
    }
    function filtro(text: string): Tarefa[] {
        const arrayFiltrado: Tarefa[] = [];
        for (let i = 0; i < tarefas.length; i++) {
            if (tarefas[i].titulo.includes(text)) {
                arrayFiltrado.push(tarefas[i]);
            }
        }
        return arrayFiltrado;
    }
    return (
        <div>
            <TaskStats abrirForms={abrirForms} listaDetarefas={tarefas} filtro={filtro} />
            {aberto && <TaskFormulario salvarTarefa={salvarTarefa} listaDeTarefas={tarefas} alternarStatus={alterarStatus} removerTarefa={removerTarefa} fecharForms={fecharForms} />}
        </div>
    )
}
export default TaskPage;