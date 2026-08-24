import { useState } from "react";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [sum, setSum] = useState(0);

  const handleSum = () => {
    setSum(Number(num1) + Number(num2));
  };

  return (
    <div>
      <h1>Simple Calculator</h1>

      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <button onClick={handleSum}>Sum</button>

      <p>Sum = {sum}</p>
    </div>
  );
}

export default App;