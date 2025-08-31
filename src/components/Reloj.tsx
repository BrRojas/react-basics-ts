import { useEffect } from "react";
import { useState } from "react";

export function Reloj () {

    const [time, setTime] = useState<string>(new Date().toLocaleTimeString());

    useEffect(() => {   
        const intervalo = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
            console.log("Componente Reloj renderizado");
        }, 1000);
        return () => clearInterval(intervalo);
    }, []);

    return (
        <div>
            <h1>Reloj {time}</h1>
            <p>El reloj está activo. Revisa la consola para ver los mensajes cada segundo.</p>
        </div>
    );
}
