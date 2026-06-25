import React from "react"
import Navegacao from "../components/Navegacao"
import ProdutosExemplo from "../data/ProdutosExemplo"
import Janela from "../components/Janela"


export default function Carrinho() {
  return (
    <>
      <Navegacao titulo="VITRINE">
        <a href="/"> Inicio </a>
        <a href="/promocao"> Promocao </a>
        <a href="/carrinho"> Carrinho </a>
      </Navegacao>
      <Janela>
        <table width="100%">
        <tbody>
            <tr>
            <td> Codigo </td>
            <td> Modelo do Produto </td>
            <td> R$ 1.000,00 </td>
            </tr>
        </tbody>
        </table>
        <h1> Total R$ 1.000,00 </h1>
      </Janela>
    </>
  )
}

export default function SalvarCarrinho(codigo) {
  const texto    = localStorage.getItem("carrinho")  
  const carrinho = JSON.parse(texto || "[]")          
  carrinho.push(codigo)                               
  localStorage.setItem("carrinho",                    
    JSON.stringify(carrinho))
}
