import { use, useState } from "react";
import Button from "./Button";
import Count from "./Count";

export default function App() {
  const [contador, setContador] = useState(0);
  return (
    <>
      <Count valor={contador} />

      <Button 
      texto="Diminuir" 
      contador={contador}
      setContador={setContador}
      />
      <Button 
      texto="Resetar" 
      contador={contador}
      setContador={setContador}
      />
      <Button 
      texto="Aumentar" 
      contador={contador}
      setContador={setContador}
      />
    </>
  );
}
