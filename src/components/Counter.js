import React, { Component } from 'react'

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    }
  }

  increment() {
    this.setState((previousState) => ({
      count: previousState.count + 1
    }))
  }

  incrementFive() {
    this.increment()
    this.increment()
    this.increment()
    this.increment()
    this.increment()
  }


  render() {
    return (
      <div>
        <h1>this state count - {this.state.count}</h1>
        <button onClick={() => this.increment()}>Increment</button> {/* using arrow function to avoid binding issue */}  
        <button onClick={() => this.incrementFive()}>Increment 5</button>   
      </div>
    )
  }
}

export default Counter
