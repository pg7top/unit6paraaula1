import style from "styled-components";

// Container principal — esconde overflow
const Modelo = style.div`
  overflow: hidden;
`

// Título grande centralizado
const ModeloTitulo = style.div`
  font-size: 32pt;
  padding: 32px 0;
  text-align: center;
`

// Linha de links de navegação
const ModeloBotoes = style.div`
  display: flex;
  gap: 32px;
  justify-content: center;
`
export default function Navegacao({ titulo, children }) {
  return (
    <Modelo>
      <ModeloTitulo>{titulo}</ModeloTitulo>
      <ModeloBotoes>{children}</ModeloBotoes>
    </Modelo>
  )
}

