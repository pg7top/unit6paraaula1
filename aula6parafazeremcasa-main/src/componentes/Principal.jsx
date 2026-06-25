import { Link } from "react-router-dom"
import styled from "styled-components"


const Modelo = style.div `
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    justify-content: center;
    padding: 32px 0;
`

const Produto = style.div `
    background: #fff;
    padding: 8px;
    transition: 0.2s;
  &:hover {
    transform: rotateZ(2deg) scale(1.1);
    transition: 0.2s;

    }
`

const ProdutoImagem = style.img`
    height: 220px;
    object-fit: cover;
    width: 220px;
`

const ProdutoDados = style.div`
    text-align: center;
`

export default function Principal(props) {
  return (
	    <Modelo>
      {
        props.produtos.map(function(produto) {
          return (
            <Produto key={ produto.codigo }>
              <Link to={ "/produto/" + produto.codigo }>
                <ProdutoImagem
                  src={ produto.imagens[0] }
                  alt="Foto do Produto"
                />
                <ProdutoDados>
                  <div>{ produto.modelo }</div>
                  <div>R$ { produto.preco }</div>
                </ProdutoDados>
              </Link>
            </Produto>
          )})}
    </Modelo>
  )}

