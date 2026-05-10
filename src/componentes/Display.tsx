type DisplayProps = {
    operacion: string
    resultado: string
}

export function Display({
    operacion,
    resultado
}: DisplayProps) {

    return (

        <section className="display">
            <div className="operacion">
                {operacion}
            </div>

            <div className="resultado">
                {resultado}
            </div>
        </section>
        
    )

}