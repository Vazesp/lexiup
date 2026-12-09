
import { useState } from 'react'
import './App.css'

const preguntas = [
  {
    palabra: 'House',
    opciones: ['Coche', 'Casa', 'Perro', 'Mesa'],
    correcta: 'Casa'
  },
  {
    palabra: 'Achieve',
    opciones: ['Evitar', 'Perder', 'Conseguir', 'Intentar'],
    correcta: 'Conseguir'
  },
  {
    palabra: 'Reliable',
    opciones: ['Fiable', 'Rápido', 'Caro', 'Difícil'],
    correcta: 'Fiable'
  }, 
  {
    palabra: "Tired",
    opciones: ["Cansado", "Alegre", "Enérgico", "Aburrido"],
    correcta: "Cansado"
  },
  {
    palabra: "Ostrich",
    opciones: ["Avestruz","Gato", "Gallina", "Tigre"],
    correcta: "Avestruz" 
  }
]

function App() {

  const [pantalla, setPantalla] = useState('inicio')
  const [indice, setIndice] = useState(0)
  const [aciertos, setAciertos] = useState(0)

  function comenzarTest() {
    setIndice(0)
    setAciertos(0)
    setPantalla('test')
  }

  function inicio(){
    setPantalla("inicio")
  }

  function responder(respuesta: string) {

    if (respuesta === preguntas[indice].correcta) {
      setAciertos(anterior => anterior + 1)
    }

    if (indice + 1 < preguntas.length) {
      setIndice(anterior => anterior + 1)
    } else {
      setPantalla('resultado')
    }
  }

  if (pantalla === 'test') {

    const preguntaActual = preguntas[indice]

    return (
      <div className="app">

        <h1>Test de vocabulario</h1>

        <p>
          Pregunta {indice + 1} de {preguntas.length}
        </p>

        <progress id="file" max={preguntas.length} value ={indice+1}></progress>

        <h2>{preguntaActual.palabra}</h2>

        <p>Selecciona la traducción correcta:</p>

        <div className="opciones">
          {preguntaActual.opciones.map(opcion => (
            <button
              key={opcion}
              onClick={() => responder(opcion)}
            >
              {opcion}
            </button>
          ))}
        </div>
        
        <button onClick={inicio}>Volver a inicio</button>
      </div>
    )
  }

  if (pantalla === 'resultado') {
    const porcentaje = Math.round(aciertos / preguntas.length * 100)
    return (
      <div className="app">

        <h1>Test finalizado</h1>

        <h2>
          {aciertos} de {preguntas.length} aciertos
        </h2>

        <h2>{preguntas.length-aciertos} de {preguntas.length} errores</h2>

        <p>
          Puntuación: {porcentaje}%
        </p>
        
        {porcentaje === 100 && (
        <p className="felicitacion">¡Felicidades! Puntuación perfecta.</p>
        )}
        

        <div className="opciones">
          <button onClick={comenzarTest}>
            Repetir test
          </button>

          <button onClick={() => setPantalla('inicio')}>
            Volver al inicio
          </button>
        </div>

      </div>
    )
  }

  return (
    <div className="app">

      <h1>LexiUp</h1>

      <p>Aprende inglés a tu ritmo</p>

      <h2>Tu progreso</h2>

      <p>Objetivo diario: 15 minutos</p>

      <button onClick={comenzarTest}>
        Comenzar test de nivel
      </button>

    </div>
  )
}

export default App
