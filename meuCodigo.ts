type Usuario = {
    id: number;
    nome: String;
    email: String;
}

interface Codigo{
    id: number;
    aluno: Usuario;
}