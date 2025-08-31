
interface SaludoProps {
  name: string
  text: string
}

export function Saludo({ name, text }: SaludoProps) {
    console.log("Componente Saludo renderizado");

  return (
    <div>
      <h1>Hola, {name}!</h1>
      <p>{text}</p>
    </div>
  )
}