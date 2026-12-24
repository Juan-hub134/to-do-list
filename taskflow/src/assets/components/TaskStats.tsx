import { useState} from "react"
import TaskForumlario from "./TaskForms";
import type { Tarefa } from "../../models/Taks";

function TaskStats(){
    const [formAberto, setFormAberto] = useState<boolean>(false);

    function abrirForms(){
        setFormAberto(true);
}
    return(
        <section className = "task-card">
            <div className = "task-card-header">
                 <h1>Minhas tarefas</h1>
                 <p>Organize suas atividades e acompanhe seu progresso.</p>
            </div>
            <div className = "task-card-body">
                <div className="tarefas-card-body">
                    <img></img>
                    <h3 className="task-card-body-h">Total de tarefas</h3>
                    <p className="task-card-body-p">5</p>
                </div>
                <div className="tarefas-card-body">
                    <img></img>
                    <h3 className="task-card-body-h">Pendentes</h3>
                    <p className="task-card-body-p">2</p>
                </div>
                <div className="tarefas-card-body">
                    <img></img>
                    <h3 className="task-card-body-h">Concluídas</h3>
                    <p className="task-card-body-p">3</p>
                </div>
            </div>
            <div className="task-progresso">
                <div className="progresso-header">
                    <h3>Progresso das tarefas</h3>
                    <span>60%</span>
                </div>
                <div className="barra-de-progresso">
                    <progress value={3} max={5}/>
                    <span>3 a  tarefas conclídas</span>
                </div>
            </div>
            <div className="historico-tarefas">
                <div className="barra-tarefas">
                    <input type="search" placeholder="Buscar tarefa..." className="busca-tarefas"/>
                    <button onClick={abrirForms} className="botao-nova-tarefa"> + Nova Terefa</button>
                </div>
                <div>
                    {formAberto&&<TaskForumlario/>}
                </div>
                
            </div>
        </section>
    )
}
 export default TaskStats  