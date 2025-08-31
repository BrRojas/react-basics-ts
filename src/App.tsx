import { Contador } from "./components/Contador"
import Lista from "./components/Lista"
import {Reloj} from "./components/Reloj"
import { Saludo } from "./components/Saludo"


function App() {
  return (
    <>
      <Saludo name="Mundo" text="Este es un componente de saludo." />
      <Contador/>
      <Lista/>
      <Reloj/>
    </>
  )
}

export default App
