import React, { Component } from 'react';

// Define the shape of the Counter's state
interface CounterState {
  count: number;
}

// Counter is a class component that manages a count state
class Counter extends Component<{}, CounterState> {
  state: CounterState = {
    count: 0
  };

  // Arrow function to increment the counter
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // Render method
  render(): React.ReactNode {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Export the component as default
export default Counter;
