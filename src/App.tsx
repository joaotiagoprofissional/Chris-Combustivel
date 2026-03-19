import { useState, FormEvent } from 'react'
import './app.css'

type Valor = {
  title: string,
  alcool: string | number,
  gasolina: string | number
}

function App() {
  const [ inputAlcool, setInputAlcool ] = useState<number | ''>('')  
  const [ inputGasolina, setInputGasolina ] = useState<number | ''>('')
  const [ valorFormula, setvalorFormula ] = useState<number | ''>('')
  const [ valor, setValor ] = useState<Valor | null>(null)

  const calcular = (e: FormEvent)=>{
    e.preventDefault()
    
    if(inputAlcool === '' || inputGasolina === '')
      return

    let calculo = (inputAlcool / inputGasolina)
    setvalorFormula(Number(calculo.toFixed(2)))
    
    if(calculo <= 0.7){
      setValor({
        title: 'Compensa usar Álcool',
        alcool: formatarMoeda(Number(inputAlcool)),
        gasolina: formatarMoeda(Number((inputGasolina)))
      })
    }else{
      setValor({
        title: 'Compensa usar Gasolina',
        alcool: formatarMoeda(Number(inputAlcool)),
        gasolina: formatarMoeda(Number((inputGasolina)))
      })
    }

    setInputAlcool('')
    setInputGasolina('')
    
  }

  function formatarMoeda(valor: number){
    let valorFormatado = valor.toLocaleString('pt-br',
      {
        style: 'currency',
        currency: 'BRL'
      })

      return valorFormatado
  }

  return(
    <div>
      <main className="container">
        <img className='logo' src="../assets/logo.png" alt="Logo" />
        <h1 className="title">CALCULADORA DE COMBUSTÍVEIS</h1>
        <form className='form' onSubmit={ calcular } >
          <label>Álcool (Preço por Litro)</label>
          <input
            className="input"
            type="number" 
            placeholder="Valor"
            min='1'
            step='0.01'
            required
            value={inputAlcool}
            onChange={(e)=>{
              const value = e.target.value
              setInputAlcool(value === '' ? '' : Number(value))
            }}
          />
          <label>Gasolina (Preço por Litro)</label>
          <input
            className="input"
            type="number" 
            placeholder="Valor"
            min='1'
            step='0.01'
            required
            value={inputGasolina}
            onChange={(e)=>{
              const value = e.target.value
              setInputGasolina(value === '' ? '' : Number(value))
            }}
          />
          <button className='btn' type='submit'>Calcular</button>
        </form>
        {valor &&(
          <section className='result'>
            <h3 className='result-title'>{valor.title}</h3>
            <span>Álcool {valor.alcool}</span>
            <span>Gasolina {valor.gasolina}</span>
            <div>
              {valorFormula !== '' && (
                <span>Resultado do cálculo: {valorFormula}</span>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  )
  
}

export default App
