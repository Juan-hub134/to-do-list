import type { Tarefa } from "../../models/Taks"
import { useState } from "react";
import '../../styles/taskForms.css'

interface contratoTaskPage {
    salvarTarefa: (titulo: string) => void;
    listaDeTarefas: Tarefa[];
    alternarStatus: (id: number) => void;
    removerTarefa: (id: number) => void;
    fecharForms: () => void;
}

function TaskFormulario({ salvarTarefa, listaDeTarefas, alternarStatus, removerTarefa, fecharForms }: contratoTaskPage) {
    const [titulo, setTitulo] = useState("");//responsabilidade do salvar
    function salvarInput(evento: React.SubmitEvent<HTMLFormElement>) {
        evento.preventDefault();
        salvarTarefa(titulo);
        setTitulo("");
    }
    return (
        <section>
            <div className="modal">
                <h2>Nova tarefa</h2>
                <form className="formulario" onSubmit={salvarInput}>
                    <label >Título da tarefa</label>
                    <input type="text" value={titulo} onChange={(evento) => setTitulo(evento.target.value)}></input>
                    <button type="button" onClick={fecharForms}></button>cancelar<button type="submit">Salvar</button>
                </form>
            </div>
            <ul>
                {listaDeTarefas.map((tarefa) => (
                    <li key={tarefa.id}>
                        <input type="checkbox"
                            checked={tarefa.status == "concluído"}
                            onChange={() => alternarStatus(tarefa.id)}
                        /> <strong>{tarefa.titulo}</strong> - Status: {tarefa.status} <button className="remover-tarefa" onClick={() => removerTarefa(tarefa.id)}>remover</button>
                    </li>))
                }
            </ul>
        </section>
    )
}
export default TaskFormulario