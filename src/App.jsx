import React, { useState } from 'react';

function App() {
  
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState(null);

 
  const somar = () => {
    const soma = parseFloat(num1) + parseFloat(num2);
    setResultado(soma);
  };

  return (
    <div className="App">
      <h1>Calculadora de Soma</h1>
      
      
      <div>
        <input 
          type="number" 
          value={num1} 
          onChange={(e) => setNum1(e.target.value)} 
          placeholder="Digite o primeiro número" 
        />
        <input 
          type="number" 
          value={num2} 
          onChange={(e) => setNum2(e.target.value)} 
          placeholder="Digite o segundo número" 
        />
        <button onClick={somar}>Calcular Soma</button>
      </div>
      
      
      {resultado !== null && (
        <p>Resultado da soma: {resultado}</p>
      )}
    </div>
  );
}

export default App;