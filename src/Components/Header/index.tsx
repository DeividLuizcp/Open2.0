import './estilo.css';
import{ header } from '../../Dados';

export default function Header() {
  return (
    <header className="header">
        <h1>{header[0].nome}</h1>
      </header>
  );
}