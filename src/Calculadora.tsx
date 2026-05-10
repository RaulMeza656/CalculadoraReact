import { Display } from "./componentes/Display"
import { Teclado } from "./componentes/Teclado"
import { useState } from "react"
import { Link } from "react-router-dom"



export function Calculadora() {

    const [operacion, setOperacion] = useState("")
    const [resultado, setResultado] = useState("")
    const [yaCalculo, setYaCalculo] = useState(false)

    function presionarNumero(valor: string) {
        if (yaCalculo) {
            setResultado(valor)
            setOperacion("")
            setYaCalculo(false)
            return
        }

        setResultado(resultado + valor);
    }

    const presionarOperador = (operador: string) => {
        if (resultado === "") return

        if (yaCalculo) {
            setOperacion(resultado + operador)
            setResultado("")
            setYaCalculo(false)
            return
        }

        if (operacion !== "") {
            const expresion = operacion + resultado
            const total = eval(expresion)

            const totalFormateado = parseFloat(
                total.toFixed(2)
            ).toString()

            setOperacion(totalFormateado + operador)
            setResultado("")
            setYaCalculo(false)
            return;
        }

        setOperacion(resultado + operador)
        setResultado("")
        setYaCalculo(false)
    }
    function presionarIgual() {
        const expresion = operacion + resultado
        const total = eval(expresion)

        setOperacion(expresion + "=")
        setResultado(total.toString())
        setYaCalculo(true)
    }

    function limpiar() {
        setOperacion("")
        setResultado("")
    }

    return (
        <div >
            <div className="titulo">
                Calculadora
            </div>
            <div className="marco">

                <Display
                    operacion={operacion}
                    resultado={resultado}
                />

                <Teclado
                    presionarNumero={presionarNumero}
                    presionarOperador={presionarOperador}
                    presionarIgual={presionarIgual}
                    limpiar={limpiar}

                />

            </div>

            <footer className="footer">
                <Link to="/informacion">
                    <button type="button" className="info">
                        Informacion
                    </button>
                </Link>
            </footer>

        </div>


    )

}
