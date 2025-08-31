import { useState } from "react";

export const Contador = () => {
  const [count, setCount] = useState<number>(0);


  const handleIncrement = () => {
    setCount(count + 1);
    console.log("Componente Contador renderizado");
    
};

    return (
      <div>
        <h1>Contador: {count}</h1>
        <button onClick={handleIncrement}>Incrementar</button>
      </div>
    );
};

export default Contador;
