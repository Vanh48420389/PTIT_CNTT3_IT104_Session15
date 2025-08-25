import React, { Component } from 'react'
type State = {
    date: string;
    checked?: boolean;
}

export default class Exercise03 extends Component<{}, State> {
    constructor(props: any) {
        super(props)
        this.state = {
            date: "",
            checked: false
        }
    }

    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ date: event.target.value })
        this.setState({ checked: false })
    }

    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        this.setState({ checked: true })
    }

    render() {
        return (
            <div>
                <h2>Date: {this.state.checked?this.state.date:""}</h2>
                <form onSubmit={this.handleSubmit}>
                    <input
                        type="date"
                        value={this.state.date}
                        onChange={this.handleChange}
                    />
                    <button type="submit">Submit</button>
                </form>
            </div>
        )
    }
}