import type { Palabra } from "../types";
import Boton from "./Boton";
import { useState } from "react";

interface TarjetaPalabraProps {
    palabra : Palabra
}



function TarjetaPalabra({
    palabra
}: TarjetaPalabraProps){

    const [mostrar, setMostrar] = useState(false)

    function mostrarPalabra(){
        if(mostrar === false){
            setMostrar(true)
        }else{
            setMostrar(false)
        }
    }


    return(
            <article className="tarjeta-palabra">
                <div className="palabra-cabecera">
                    <h2>{palabra.palabra}</h2>

                    <span className="etiqueta-nivel">
                        {palabra.nivel}
                    </span>
                </div>
                <p className="tipo-palabra">
                    {palabra.tipo}
                </p>

                {mostrar && <h3>{palabra.traduccion}</h3>}

                <span className="etiqueta-categoria">
                    {palabra.categoria}
                </span>

                <div className="ejemplo-palabra">       
                    <p>{palabra.ejemplo}</p>

                    <small>{mostrar && palabra.ejemploTraduccion}</small>
                </div>

                <div className= "boton-traduccion">
                    <Boton
                        texto = {mostrar ? "Quitar traducción" : "Mostrar traducción"}
                        onClick={mostrarPalabra}
                    />
                </div>
        </article>
    )
}

export default TarjetaPalabra