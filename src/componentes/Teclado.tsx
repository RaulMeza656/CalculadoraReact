type TecladoProps = {
    presionarNumero: (valor: string) => void
    presionarOperador: (operador: string) => void
    presionarIgual: () => void
    limpiar: () => void
};

export function Teclado({
    presionarNumero,
    presionarOperador,
    presionarIgual,
    limpiar
}: TecladoProps) {

                return (
                    <section className="teclado">
                    <div className="fila1">
                        <button type="button" className="numeros" onClick={()=> presionarNumero("7")}>7</button>
                        <button type="button" className="numeros" onClick={()=> presionarNumero("8")}>8</button>
                        <button type="button" className="numeros" onClick={()=> presionarNumero("9")}>9</button>
                        <button type="button" className="operador" onClick={()=> presionarOperador("/")}>/</button>
                    </div>

                    <div className="fila2">
                        <button type="button" className="numeros" onClick={()=> presionarNumero("4")}>4</button>
                        <button type="button" className="numeros" onClick={()=> presionarNumero("5")}>5</button>
                        <button type="button" className="numeros" onClick={()=> presionarNumero("6")}>6</button>
                        <button type="button" className="operador" onClick={()=> presionarOperador("*")}>*</button>
                    </div>

                    <div className="fila3">
                        <button type="button" className="numeros" onClick={()=> presionarNumero("1")}>1</button>
                        <button type="button" className="numeros" onClick={()=> presionarNumero("2")}>2</button>
                        <button type="button" className="numeros" onClick={()=> presionarNumero("3")}>3</button>
                        <button type="button" className="operador" onClick={()=> presionarOperador("-")}>-</button>
                    </div>

                    <div className="fila4">
                        <button type="button" className="cero" onClick={()=> presionarNumero("0")}>0</button>
                        <button type="button" className="punto" onClick={()=> presionarNumero(".")}>.</button>
                        <button type="button" className="operador" onClick={()=> presionarOperador("+")}>+</button>
                    </div>

                    <div className="fila5">
                         <button type="button" className="igual" onClick={presionarIgual}>=</button>
                        <button type="button" className="limpiar" onClick={limpiar}>C</button>
                    </div>
                    </section>
                )

            }
            