import React, { Component } from 'react';

type State = {
  count: number;
};

export default class Exercise08 extends Component<{}, State> {
  private timeID: ReturnType<typeof setInterval> | undefined;

  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0,
    };
    this.timeID = undefined;
  }

  componentDidMount(): void {
    this.timeID = setInterval(() => {
      this.setState((prevState) => ({
        count: prevState.count >= 10 ? 0 : prevState.count + 1,
      }));
    }, 1000);
  }

  componentWillUnmount(): void {
    if (this.timeID) {
      clearInterval(this.timeID);
    }
  }

  render() {
    return (
      <div>
        <h2> Counter: {this.state.count}</h2>
      </div>
    );
  }
}
