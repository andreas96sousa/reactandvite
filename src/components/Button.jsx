export default function Button({texto, contador, setContador}){
    function verify(){
        switch(texto){
            case "Diminuir": 
                return setContador(contador - 1)
            case "Resetar": 
                return setContador(0)
            case "Aumentar": 
                return setContador(contador + 1)
            
        }        
    }
    return <button onClick={verify}> {texto} </button>
}

