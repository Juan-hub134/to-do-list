import { useState } from "react";
import type { Tarefa } from "../../models/Taks";
import '../../styles/taskStats.css'

interface contratoTaskPage {
    abrirForms: () => void;
    listaDetarefas: Tarefa[];
    filtro: (text: string) => Tarefa[];
}
function TaskStats({ abrirForms, listaDetarefas, filtro }: contratoTaskPage) {
    const totalDeTarefas = listaDetarefas.length;
    const [procurar, setProcura] = useState("");
    function tarefasConcluidas(): number {
        let contador: number = 0;
        for (let i = 0; i < listaDetarefas.length; i++) {
            if (listaDetarefas[i].status == "concluído") {
                contador += 1;
            }
        }
        return contador
    }
    const totalDeTarefasConcluidas = tarefasConcluidas();
    const totalDeTarefasPedentes = totalDeTarefas - tarefasConcluidas();
    const porcentagem = (totalDeTarefasConcluidas / totalDeTarefas) * 100;
    const listaFiltrada = filtro(procurar);
    return (
        <section className="task-card">
            <div className="task-card-header">
                <h1>Minhas tarefas</h1>
                <p>Organize suas atividades e acompanhe seu progresso.</p>
            </div>
            <div className="task-card-body">
                <div className="tarefas-card-body">
                    <img></img>
                    <h3 className="task-card-body-h">Total de tarefas</h3>
                    <p className="task-card-body-p">{totalDeTarefas}</p>
                </div>
                <div className="tarefas-card-body">
                    <img></img>
                    <h3 className="task-card-body-h">Pendentes</h3>
                    <p className="task-card-body-p">{totalDeTarefasPedentes}</p>
                </div>
                <div className="tarefas-card-body">
                    <img></img>
                    <h3 className="task-card-body-h">concluídas</h3>
                    <p className="task-card-body-p">{totalDeTarefasConcluidas}</p>
                </div>
            </div>
            <div className="task-progresso">
                <div className="progresso-header">
                    <h3>Progresso das tarefas</h3>
                    <span>{porcentagem}%</span>
                </div>
                <div className="barra-de-progresso">
                    <progress value={totalDeTarefasConcluidas} max={totalDeTarefas} />
                    <span>{totalDeTarefasConcluidas} a  tarefas conclídas</span>
                </div>
            </div>
            <div className="historico-tarefas">
                <div className="barra-tarefas">
                    <input type="search" placeholder="Buscar tarefa..." className="busca-tarefas"
                        value={procurar} onChange={(evento) => setProcura(evento.target.value)} />
                    {procurar != "" && (
                        <div className="lista-filtrada">
                            <ul>
                                {listaFiltrada.map((tarefa) => (
                                    <li key={tarefa.id}>
                                        <strong>{tarefa.titulo}</strong> -status {tarefa.status}
                                    </li>
                                )
                                )}
                            </ul>
                        </div>
                    )}
                    <button onClick={abrirForms} className="botao-nova-tarefa"> + Nova Terefa</button>
                </div>
            </div>
        </section>
    )
}
export default TaskStats  