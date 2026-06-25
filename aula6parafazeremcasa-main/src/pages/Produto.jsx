import {Link, useParams} from 'react-router-dom'
import Navegação from '../componentes/Navegacao'
import Exibidor from '../componentes/Exibidor'
import ProdutosExemplos from '../datas/ProdutosExemplos';

export default function Produto(){

    const{ codigo } = useParams();

    return (
        <>
            <Navegação titulo = "VITRINE"/>
            <Link to = "/">Home</Link>
            <Link to = "/promoção">Promoção</Link>
            <Link to = "/carrinho">Carrinho</Link>
             {/*O componente exibidor*/}
             <Exibidor produto = {ProdutosExemplos.find((produto) => produto.codigo === codigo)}/>
        </>
       
    );
}