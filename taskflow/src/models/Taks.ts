export class Tarefa{
    id:number;
    titulo:string;
    status:string
    constructor(id:number,titulo:string, status:string){
        this.titulo = titulo;
        this.id = id;
        this.status = status
    }
}