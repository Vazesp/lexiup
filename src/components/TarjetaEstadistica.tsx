interface TarjetaEstadisticaProps{
    titulo: string
    valor: number
}

function TarjetaEstadistica({
    titulo,
    valor
}: TarjetaEstadisticaProps){
    return(
        <div className="tarjeta-estadistica">
            <p>{titulo}</p>

            <h2>{valor}</h2>
        </div>
    )
}

export default TarjetaEstadistica