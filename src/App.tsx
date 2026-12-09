import { useState } from 'react'

import Inicio from './components/Inicio'
import TestNivel from './components/TestNivel'
import Resultado from './components/Resultado'
import Boton from './components/Boton'

import { preguntas } from './data/preguntas'
import type { Pantalla } from './types'

import './App.css'

function App() {

  // Configuración
  const objetivoDiario = 15

  // Estados
  const [pantalla, setPantalla] = useState<Pantalla>('inicio')
  const [indice, setIndice] = useState(0)
  const [aciertos, setAciertos] = useState(0)

  // Iniciar test
  function comenzarTest() {
    setIndice(0)
    setAciertos(0)
    setPantalla('test')
  }

  // Gestionar respuesta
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

  // Regresar al inicio
  function volverInicio() {
    setPantalla('inicio')
  }

  // Selección de pantalla
  switch (pantalla) {

    case 'inicio':
      return (
        <Inicio
          objetivoDiario={objetivoDiario}
          onComenzarTest={comenzarTest}
        />
      )

    case 'test':
      return (
        <TestNivel
          preguntas={preguntas}
          indice={indice}
          onResponder={responder}
          onSalir={volverInicio}
        />
      )

    case 'resultado':
      return (
        <Resultado
          aciertos={aciertos}
          total={preguntas.length}
          onRepetir={comenzarTest}
          onVolver={volverInicio}
        />
      )
  }
}

export default App
