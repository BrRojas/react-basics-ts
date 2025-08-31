import { useState } from "react";


export const Lista = () => {
    const [items, setItems] = useState<string[]>([]);
    const [inputValue, setInputValue] = useState<string>("");

    const handleAddItem = () => {
        if (inputValue.trim() !== "") {
            setItems([...items, inputValue]);
            setInputValue("");
            console.log("Componente Lista renderizado");
        }
    };

    return (
        <div>
            <h1>Lista de Ítems</h1>
            <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
            <button onClick={handleAddItem}>Agregar Ítem</button>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
}
export default Lista;