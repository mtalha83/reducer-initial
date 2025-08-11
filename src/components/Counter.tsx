import { useReducer} from 'react'

type State = {
    count: number
}

type Action = {type: "INCREMENT"} | {type: "DECREMENT"}

const reducer = (state, action)=>{
    switch(action.type){
        case "INCREMENT":
            return {count: state.count+1}

        case "DECREMENT":
            return {count: state.count-1}
        default:
            state
    }


}

const Counter = () => {
    const [state, dispatch] = useReducer(reducer, {count: 0})

  const handleIncrement = () => {
    dispatch({ type: "INCREMENT"})
  }

  const handleDecrement = () => {
    dispatch({ type: "DECREMENT"})
  }

  return (
    <div>
      <span className="count">{state.count}</span>
      <div>
        <button onClick={handleDecrement} disabled={!state.count}>
          Decrement
        </button>
        <button onClick={handleIncrement}>Increment</button>
      </div>
    </div>
  )
}

export default Counter