import { Link } from "react-router-dom";

export function Informacion() {

    return (
        <div className="informacion">
            <h1>Proyecto Calculadora</h1>
            <p>
                Raul Meza Martinez
            </p>
            <Link to="/">
                <button type="button" className="regresa">
                    Regresar
                </button>
            </Link>
        </div>
    )
}