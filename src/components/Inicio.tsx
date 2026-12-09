import Boton from "./Boton"

interface InicioProps{
    objetivoDiario: number
    onComenzarTest: () => void
}

function Inicio({
    objetivoDiario,
    onComenzarTest
}: InicioProps) {

    return (
        <div className="app">
            <h1>LexiUp</h1>

            <p>Aprende inglés a tu ritmo</p>

            <h2>Tu progreso</h2>

            <p>Objetivo diario: {objetivoDiario} minutos</p>
            
            <Boton 
                texto="Comenzar test de nivel"
                onClick={onComenzarTest}
            />
        </div>
    )
}

export default Inicio