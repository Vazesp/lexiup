interface BotonProps{
    texto : string
    onClick : () => void
}

function Boton({
    texto,
    onClick
}: BotonProps){
    return(
        <button onClick={onClick}>
            {texto}
        </button>
    )
}
export default Boton