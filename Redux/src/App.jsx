import { useDispatch, useSelector,} from "react-redux";
import { increment, decrement, PlusByAmount, inputChange } from "./Redux/Counter/Counter";
import { useState } from "react";

function App() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.Counter.value);

  const [num, setnum] = useState(0)

  return (
    <>
      <h1>{count}</h1>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(PlusByAmount())}>Plus by Amount</button>
      <input type="number" value={num} onChange={((e) => {
           setnum(e.target.value) 
           dispatch(inputChange(Number(num)))
      })}/>
    </>
  );
}

export default App;