import "./estilo.css"

interface CardProps {
  id: number;
  icone: string;
  cor: string;
  titulo: string;
  descricao: string;
  tecnologias: string[];
  link: string;
}
export default function Cards({ id, icone, cor, titulo, descricao, tecnologias, link }: CardProps) {
    return (
        <div className="card-imagem-container" style={{ backgroundColor: cor }}>
            <img src={icone} alt="" />
             <div className="card-conteudo"></div>
             <h3 className="card-titulo">{titulo}</h3>
             <p className="card-texto">{descricao}</p>
             <div className="categorias-container">
             {tecnologias.map((tecnologia, index) => (
               <span key={index} className="categoria">
                 {tecnologia}
              </span>
                ))}
            </div>
            <a href={link} target="_blank" rel="noopener noreferrer">Ver projeto</a>


        </div>
        // <div className="card-imagem-container" style={{ backgroundColor: cor }}>
        //   <img src={icone} alt={titulo} className="card-imagem" />
        // </div>
        // <div className="card-conteudo">
        //   <h3 className="card-titulo">{titulo}</h3>
        //   <p className="card-texto">{descricao}</p>
        //   <div className="categorias-container">
        //     {tecnologias.map((tecnologia, index) => (
        //       <span key={index} className="categoria">
        //         {tecnologia}
        //       </span>
        //     ))}
        //   </div>
        //   <a href={link} className="card-botao" target="_blank" rel="noopener noreferrer">
        //     Ver projeto
        //   </a>
        // </div>
    )

}