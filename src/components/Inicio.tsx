
import Boton from './Boton'
import type { Nivel } from '../types'

interface InicioProps {
  objetivoDiario: number
  nivelEstimado: Nivel | null
  onComenzarTest: () => void
  onAbrirDiccionario: () => void
  onComenzarSesion: () => void
}

function Inicio({
  objetivoDiario,
  nivelEstimado,
  onComenzarTest,
  onAbrirDiccionario,
  onComenzarSesion
}: InicioProps) {

  return (
    <div className="app">

      <h1>LexiUp</h1>

      <p>Aprende inglés a tu ritmo</p>

      <h2>Tu progreso</h2>

      <div className='nivel-inicio'>
        <p>Tu nivel de vocabulario</p>

        <h2>{nivelEstimado ?? "Sin determinar"}</h2>
      </div>

      <p>Objetivo diario: {objetivoDiario} minutos</p>

      <div className="opciones">

        <Boton
          texto={
            nivelEstimado
              ? "Repetir test de nivel"
              : "Comenzar test de nivel"
          }
          onClick={onComenzarTest}
        />

        <Boton
          texto='Comenzar sesión'
          onClick={onComenzarSesion}
        />

        <Boton
          texto="Explorar diccionario"
          onClick={onAbrirDiccionario}
        />

      </div>

    </div>
  )
}

export default Inicio
