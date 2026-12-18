
import { useState } from 'react'

import Inicio from './components/Inicio'
import TestNivel from './components/TestNivel'
import Resultado from './components/Resultado'
import Diccionario from './components/Diccionario'

import { crearTest, registrarRespuesta } from './utils/testnivel'

import type { Pantalla, EstadoTest } from './types'

import './App.css'

function App() {

  const objetivoDiario = 15

  const [pantalla, setPantalla] =
    useState<Pantalla>('inicio')

  const [test, setTest] =
    useState<EstadoTest | null>(null)

  function comenzarTest() {
    setTest(crearTest())
    setPantalla('test')
  }

  function responder(respuesta: string) {

    if(!test) return
    const nuevoEstado = registrarRespuesta(
      test,
      respuesta
    )

    setTest(nuevoEstado)

    if(nuevoEstado.resultado){
      setPantalla("resultado")
    }
  }

  function volverInicio() {
    setPantalla('inicio')
  }

  function abrirDiccionario() {
    setPantalla('diccionario')
  }

  switch (pantalla) {

    case 'inicio':
      return (
        <Inicio
          objetivoDiario={objetivoDiario}
          nivelEstimado = {test?.resultado?.nivelEstimado ?? null}
          onComenzarTest={comenzarTest}
          onAbrirDiccionario={abrirDiccionario}
        />
      )

    case 'test':

      if(!test){
        return <p>No hay ningún test activo</p>
      }

      return (
        <TestNivel
          preguntas={test.preguntas}
          indice={test.indice}
          onResponder={responder}
          onSalir={volverInicio}
        />
      )

    case 'resultado':

      if(!test?.resultado){
        return <p>No hay resultados disponibles</p>
      }  

      return (
        <Resultado
          aciertos={test.resultado.aciertos}
          total={test.resultado.total}
          nivelEstimado={test.resultado.nivelEstimado}
          respuestas = {test.respuestas}
          onRepetir={comenzarTest}
          onVolver={volverInicio}
        />
      )

    case 'diccionario':
      return (
        <Diccionario
          onVolver={volverInicio}
        />
      )
  }
}

export default App
