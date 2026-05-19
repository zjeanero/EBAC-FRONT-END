import { useState } from "react"
import styles from './App.module.css'


function App() {
    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')
    const [resultado, setResultado] = useState('')

    const calcularIMC = () => {
        const imc = parseFloat(peso) / (parseFloat(altura) * parseFloat(altura))

        let classificacao = ''
            if (imc <= 18.5) {
                classificacao = "Abaixo do peso"
            } else if (imc > 18.5 && imc <= 24.9) {
                classificacao = "Peso normal"
            } else if (imc >= 25 && imc <= 29.9) {
                classificacao = "Sobrepeso"
            } else if (imc >= 30 && imc <= 34.9) {
                classificacao = "Obesidade grau 1"
            } else if (imc >= 35 && imc <= 39.9) {
                classificacao = "Obesidade grau 2"
            } else if (imc >= 40) {
                classificacao = "Obesidade grau 3"
            }

            setResultado(`Seu IMC é ${imc.toFixed(2)} - ${classificacao}`)
    }

    return (
        <div className={styles.container}>
            <h1>Calcúlo IMC</h1>
                <input className={styles.input} type="text" placeholder="peso ex: 100" value={peso} onChange={e => setPeso(e.target.value)}/>
                <input className={styles.input} type="text" placeholder="altura ex: 1.85" value={altura} onChange={e => setAltura(e.target.value)}/>
                <button className={styles.button} type="submit" onClick={calcularIMC} >Calcular</button>
            <h2 className={styles.result} >{resultado}</h2>
        </div>
    )
}



export default App
