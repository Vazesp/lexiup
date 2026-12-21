
import { useState } from 'react'

import Inicio from './components/Inicio'
import TestNivel from './components/TestNivel'
import Resultado from './components/Resultado'
import Diccionario from './components/Diccionario'
import Sesion from './components/Sesion'
import ResultadoSesion from './components/ResultadoSesion'

import { crearSesion } from './utils/sesion'

import { crearTest, registrarRespuesta } from './utils/testnivel'

import type { Pantalla, EstadoTest, Ejercicio, 
  ResultadoSesion as DatosResultadoSesion } from './types'

import './App.css'


function App() {

  const objetivoDiario = 15

  const [pantalla, setPantalla] =
    useState<Pantalla>('inicio')

  const [test, setTest] =
    useState<EstadoTest | null>(null)

  const [ejercicios, setEjercicios] = useState<Ejercicio[]>([])

  const [resultadoSesion, setResultadoSesion] = useState<DatosResultadoSesion | null>(null)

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

  function comenzarSesion(){
    const nivel = test?.resultado?.nivelEstimado ?? null

    setEjercicios(crearSesion(nivel))
    setResultadoSesion(null)
    setPantalla('sesion')
  }

  function terminarSesion(resultado: DatosResultadoSesion){
    setResultadoSesion(resultado)
    setPantalla('resultado-sesion')
  }

  switch (pantalla) {

    case 'inicio':
      return (
        <Inicio
          objetivoDiario={objetivoDiario}
          nivelEstimado = {test?.resultado?.nivelEstimado ?? null}
          onComenzarTest={comenzarTest}
          onAbrirDiccionario={abrirDiccionario}
          onComenzarSesion={comenzarSesion}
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
    
    case 'sesion':
      return (
        <Sesion
          ejercicios={ejercicios}
          onTerminar={terminarSesion}
          onSalir={volverInicio}
        />
      )
    
    case 'resultado-sesion':
      if(!resultadoSesion){
        return <p>No hay resultados de la sesión</p>
      }
      return(
        <ResultadoSesion
          resultado={resultadoSesion}
          onVolver={volverInicio}
        />
      )
  }
}

export default App
