import "./estilo.css"

export default function Busca() {
    return(
        <div className="busca">
            <input className="busca_input" type="text" placeholder="Digite sua busca..." />
            <button className="busca_botao">Buscar</button>
        </div>
    )
}