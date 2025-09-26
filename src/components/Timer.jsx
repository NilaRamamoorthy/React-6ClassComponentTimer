import React, { Component } from 'react';

class Timer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      time: new Date().toLocaleTimeString(),
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({
        time: new Date().toLocaleTimeString(),
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    return (
      <div className="text-center p-6 bg-white rounded shadow-md w-72 mx-auto">
        <h1 className="text-2xl font-bold mb-4 text-blue-600">🕒 Timer</h1>
        <p className="text-xl font-mono text-gray-800">{this.state.time}</p>
      </div>
    );
  }
}

export default Timer;
