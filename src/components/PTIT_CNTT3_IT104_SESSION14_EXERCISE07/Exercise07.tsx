import React, { Component } from 'react';

type State = {
    time: Date;
};

export default class Exercise07 extends Component<{}, State> {
    timeID: ReturnType<typeof setInterval> | undefined;

    constructor(props: {}) {
        super(props);

        this.state = {
            time: new Date(),
        };

        this.timeID = undefined;
    }

    componentDidMount(): void {
        this.timeID = setInterval(() => {
            this.setState({ time: new Date() });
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
                <h2> Time: {this.state.time.toLocaleTimeString()}</h2>
            </div>
        );
    }
}
