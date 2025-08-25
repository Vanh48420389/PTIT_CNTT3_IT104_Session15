import React, { Component } from 'react'
import DetailPost from './DetailPost'
type Post = {
    id: number,
    title: string
    content: string
    author: string
}

type Props = {
    user: Post[];
}

export default class ListPost extends Component<Props> {

    render() {
        return (
            <div>
                {this.props.user.map((post, index) => (
                    <div key={index} >
                        <p>Id : {post.id}</p>
                        <p>Title :{post.title}</p>
                        <p>Content :{post.content}</p>
                        <p>Author: {post.author}</p>
                    </div>
                ))}
            </div>
        )
    }
}
