import { useSelector, useDispatch } from "react-redux"
import { increment, decrement } from "./actions/counterActions"

export default function App() {
  const count = useSelector((state) => state.count)
  const dispatch = useDispatch()

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Count: {count}</h1>

      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  )
}
