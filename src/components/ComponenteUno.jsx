import ComponenteTres from "./ComponenteTres"

function ComponenteUno() {
  return (
    <div className="principal">
      <div></div>
      <div className="fila-tarjetas">
        <ComponenteTres />
        <ComponenteTres />
        <ComponenteTres />
      </div>
      <p>COMPONENTE UNO</p>
    </div>
  )
}

export default ComponenteUno