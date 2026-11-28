 import { Link } from 'react-router-dom';


 
 function Cabecalho() {
    return (
        <header>
            <h1>Meu Portfólio</h1>
            <nav>
                <a href="/">Início</a>
                <a href="/gestao">Gestão</a>
            </nav>
        </header>
    );
 }

 export default Cabecalho;