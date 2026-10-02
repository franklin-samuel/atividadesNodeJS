import {useState} from "react";
import CampoTexto from "./CampoTexto";


export default function FormularioProfessor(props) {

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [cpf, setCpf] = useState("");
    const [disciplina, setDisciplina] = useState("");
    const [dataAdmissao, setDataAdmissao] = useState("");

    function handleSubmit(e) {

        e.preventDefault();
        const professor = {
            nome: nome,
            email: email,
            cpf: cpf,
            disciplina: disciplina,
            dataAdmissao: dataAdmissao,
        };

        props.aoSalvar(professor);
        setNome("");
        setEmail("");
        setCpf("");
        setDisciplina("");
        setDataAdmissao("");

    }

    return (

        <form className='formulario-aluno' onSubmit={handleSubmit}>
            <CampoTexto rotulo="Nome" valor={nome} aoAlterar={setNome} />
            <CampoTexto rotulo="Email" valor={email} aoAlterar={setEmail} />
            <CampoTexto rotulo="CPF" valor={cpf} aoAlterar={setCpf} />
            <CampoTexto rotulo="Disciplina" valor={disciplina} aoAlterar={setDisciplina} />
            <CampoTexto tipo="date" rotulo="Data Admissão" valor={dataAdmissao} aoAlterar={setDataAdmissao} />
            <button type='submit'>Cadastrar</button>
        </form>

    )


}