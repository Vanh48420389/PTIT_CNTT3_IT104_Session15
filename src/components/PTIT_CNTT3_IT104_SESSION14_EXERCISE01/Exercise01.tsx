import React, { Component } from 'react'
type Props = {
    user: { email: string }
}

export default class Exercise01 extends Component<{}, Props> {
    constructor(props: any) {
        super(props)
        this.state = {
            user: { email: '' }
        }
    }
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ user: { email: event.target.value } })
    }
    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        console.log(this.state.user.email)
    }

    render() {
        return (
            <div>
                <h2>Form</h2>
                <form onSubmit={this.handleSubmit}>
                    <label>
                        <input
                            type="text"
                            placeholder="Enter your email"
                            value={this.state.user.email}
                            onChange={this.handleChange}
                        />
                    </label>
                    <button type="submit">Submit</button>
                </form>

            </div>
        )
    }
}
