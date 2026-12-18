import TarjetaEstadistica from "./TarjetaEstadistica"
import { niveles } from "../types"
import type { Nivel, RespuestaNivel } from "../types"
import { calcularPorcentaje } from "../utils/testnivel"
import { MIN_ACIERTOS } from "../utils/testnivel"

interface ResultadoProps {
    aciertos: number
    total: number
    nivelEstimado : Nivel | null
    respuestas: RespuestaNivel[]
    onRepetir : () => void
    onVolver : () => void
}

function Resultado({
    aciertos,
    total,
    nivelEstimado,
    respuestas,
    onRepetir,
    onVolver,
    
}: ResultadoProps){
    const incorrectas = total-aciertos
    const porcentaje = calcularPorcentaje(aciertos, total)

    const resultadosPorNivel = niveles.map(nivel => {
        const respuestasNivel = respuestas.filter(
            r => r.nivel === nivel
        )

        const aciertosNivel = respuestasNivel.filter(
            r => r.acierto
        ).length

        return {
            nivel: nivel,
            aciertos: aciertosNivel,
            total: respuestasNivel.length
        }
    }).filter(r => r.total > 0)

    return(
        <div className="app">
            <h1>Test finalizado</h1>

            <div className="tarjeta_resultado">
                <h2>{Math.round(porcentaje)}%</h2>

                <div className="estadisticas">
                    <TarjetaEstadistica
                        titulo="Aciertos"
                        valor={aciertos}
                    />

                    <TarjetaEstadistica
                        titulo="Errores"
                        valor={incorrectas}
                    />
                </div>
                {aciertos == total && (
                    <h3>¡Enhorabuena! Resultado perfecto.</h3>
                )}
            </div>

            <div className="tarjeta-nivel">
                <p>Nivel de vocabulario estimado</p>

                <h2>{nivelEstimado ?? "Sin determinar"}</h2>

                <p>
                    {nivelEstimado
                        ? "Tu aprendizaje se adaptará a tus conocimientos"
                        : "Todavía no has demostrado un nivel A1 en este test"
                    }
                </p>
            </div>

            <div className="resultados-niveles">
                    <h2>Resultados por nivel</h2>

                    {resultadosPorNivel.map(resultado => (
                        <div 
                            className="resultado-nivel"
                            key = {resultado.nivel}
                        >
                            <strong>{resultado.nivel}</strong>

                            <span>
                                {resultado.aciertos}/{resultado.total}
                            </span>

                            <span className={
                                resultado.aciertos >= MIN_ACIERTOS
                                ? "superado"
                                : "no-superado"
                            }>
                                {resultado.aciertos >= MIN_ACIERTOS
                                    ? "Superado"
                                    : "No superado"
                                }
                            </span>
                        </div>
                    ))}
            </div>

            <div className="opciones">
                <button onClick={onRepetir}>
                    Repetir test
                </button>

                <button 
                    className="boton-secundatio"
                    onClick={onVolver}
                >
                    Volver inicio
                </button>
            </div>
        </div>
    )
}
export default Resultado