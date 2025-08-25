import React, { Component } from "react";

type State = {
  progress: number;
  submitProgress: number | null;
};

export default class Exercise04 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      progress: 0, 
      submitProgress: null,
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ progress: Number(event.target.value) });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({ submitProgress: this.state.progress });
  };

  render() {
    return (
      <div>
        <h3>
          Tiến độ hoàn thành:{this.state.submitProgress !== null ? `${this.state.submitProgress} %` : ""}
          
        </h3>

        <form onSubmit={this.handleSubmit}>
          <input
            type="range"
            min="0"
            max="100"
            value={this.state.progress}
            onChange={this.handleChange}
          />
          <br />
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
