interface BarraProgresoProps {
    actual: number
    total: number
    titulo: string
}

function BarraProgreso({
    actual,
    total,
    titulo
}: BarraProgresoProps) {
    const porcentaje = total > 0 ? Math.round(actual / total * 100) : 0

    return (
        <div className="progreso">
            <div className="progreso-texto">
                <span>{titulo}</span>
                <span>{porcentaje}%</span>
            </div>

            <div
                className="progreso-fondo"
                role="progressbar"
                aria-label="Progreso"
                aria-valuenow={porcentaje}
                aria-valuemin={0}
                aria-valuemax={100}
            >
                <div
                    className="progreso-relleno"
                    style={{width: '${porcentaje}%' }}
                />
            </div>
        </div>
    )
}

export default BarraProgreso