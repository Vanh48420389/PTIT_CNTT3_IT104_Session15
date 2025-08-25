import React, { Component } from "react";

type State = {
  color: string;
  submitColor: string | null;
};

export default class Exercise02 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      color: "#000000", 
      submitColor: null,
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ color: event.target.value });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({ submitColor: this.state.color });
  };

  render() {
    return (
      <div>
        <h2>
          Color: { this.state.submitColor}
        </h2>

        <form onSubmit={this.handleSubmit}>
          <label>
            <input
              type="color"
              value={this.state.color}
              onChange={this.handleChange}
            />
          </label>
          <button type="submit">Submit</button>
        </form>
      </div>
    );
  }
}
