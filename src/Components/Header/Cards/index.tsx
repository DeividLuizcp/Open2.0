import "./estilo.css";

interface CardsProps {
    titulo: string;
    texto: string;
    imagem?: string;
}

export default function Cards(CardsProps: { titulo: string; texto: string; imagem?: string }) {