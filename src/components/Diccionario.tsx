
import { useState } from 'react'

import { niveles, categorias, tipos } from '../types'

import {
  vocabulario,
  buscarPalabras,
  obtenerPalabraPorId
} from '../utils/vocabulario'

import TarjetaPalabra from './TarjetaPalabra'

interface DiccionarioProps {
  onVolver: () => void
}

function Diccionario({
  onVolver
}: DiccionarioProps) {

  const [busqueda, setBusqueda] = useState('')
  const [nivel, setNivel] = useState('todos')
  const [categoria, setCategoria] = useState('todas')
  const [tipo, setTipo] = useState("todos")

  const resultados = buscarPalabras(
    busqueda,
    nivel,
    categoria,
    tipo
  )

  //Locale compare ordena en orden alfabético
  const resultadosOrdenados = resultados.sort((a,b) => a.palabra.localeCompare(b.palabra, "en", {sensitivity : "base"}))

  function limpiarFiltros() {
    setBusqueda('')
    setNivel('todos')
    setCategoria('todas')
    setTipo("todos")
  }

  return (
    <div className="app">

      <h1>Diccionario</h1>

      <p>Explora y descubre nuevo vocabulario</p>

      <div className="filtros">

        <label htmlFor="busqueda">
          Buscar palabra
        </label>

        <input
          id="busqueda"
          type="text"
          placeholder="Buscar en inglés o español..."
          value={busqueda}
          onChange={evento =>
            setBusqueda(evento.target.value)
          }
        />

        <label htmlFor="nivel">Nivel</label>

        <select
          id="nivel"
          value={nivel}
          onChange={evento =>
            setNivel(evento.target.value)
          }
        >

          <option value="todos">
            Todos los niveles
          </option>

          {niveles.map(n => (
            <option key={n} value={n}>
              {n} : {vocabulario.filter(p => p.nivel === n).length}  
            </option>
          ))}

        </select>

        <label htmlFor="categoria">Categoría</label>

        <select
          id="categoria"
          value={categoria}
          onChange={evento =>
            setCategoria(evento.target.value)
          }
        >

          <option value="todas">
            Todas las categorías
          </option>

          {categorias.map(c => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}

        </select>

        <label htmlFor='tipo'>Tipo</label>

        <select
          id='tipo'
          value={tipo}
          onChange={evento =>
            setTipo(evento.target.value)
          }
        >
          <option value="todos">
            Todos los tipos
          </option>

          {tipos.map(t => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}

        </select>

        <button
          className="boton-secundario"
          onClick={limpiarFiltros}
        >
          Limpiar filtros
        </button>

      </div>

      <p>
        Mostrando {resultados .length} de
        {' '}{vocabulario.length} palabras
      </p>

      <div className="lista-palabras">

        {resultadosOrdenados.map(palabra => (
          <TarjetaPalabra
            key={palabra.id}
            palabra={palabra}
          />
        ))}

        

        {resultados.length === 0 && (
          <p>No se han encontrado palabras.</p>
        )}

      </div>

      <button
        className="boton-secundario"
        onClick={onVolver}
      >
        Volver al inicio
      </button>

    </div>
  )
}

export default Diccionario
