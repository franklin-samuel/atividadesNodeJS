import ListaProfessores from "../components/ListaProfessores.jsx";

export default function PaginaListagemProfessores(props) {

    return (

        <div className="pagina-listagem">
            <h2>Professores Cadastrados</h2>
            <ListaProfessores professores={props.professores} aoExcluir={props.aoExcluir} />
        </div>

    )

}