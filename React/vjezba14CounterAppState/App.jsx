import React from "react"

export default function App() {

    const [count,setCount]=React.useState(0)

    function add(){
        console.log("add")
        setCount(prevCount => prevCount + 1)
    }
    function dec(){
        console.log("decreasee")
       setCount(prevCount => prevCount - 1)

    }
    function res(){
        console.log("reset")
        setCount(prevCount => prevCount * 0)
    }

    return (
        <main className="container">
            <h1>How many times will Bob say "state" in this section?</h1>
            <div className="counter">
                <button className="minus" onClick={dec} aria-label="Decrease count">–</button>
                <h2 className="count">{count}</h2>
                <button className="plus" onClick={add} aria-label="Increase count">+</button>
            </div>
            <button className="reset" onClick={res} aria-label="Reset count">Reset</button>
        </main>
    )
}