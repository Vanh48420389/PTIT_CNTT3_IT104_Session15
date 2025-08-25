import React, { Component } from 'react'
import ListPost from './ListPost'

type Post = {
    id : number,
    title: string
    content: string
    author: string
}
type State = {
    posts : Post[];
}


export default class DetailPost extends Component<{}, State> {
  constructor(props: any) {
    super(props)
    this.state = {
        posts: [
            { id : 1, title: "Tại sao lại lên học ReactJS", content: "Học ReactJS để đi làm", author: "David" },
            { id : 2, title: "Props trong ReactJS", content:"props giúp truyền dữ liệu từ components con xuống cha", author: "Linda" },
            { id : 3, title: "State trong ReactJS", content: "State giúp trữ trạng thái dữ liệu bên trong một component", author: "David" }
        ]
        
    }
  }
  render() {
    return (
      <div>
        <h2>Danh sách bài viết</h2>
        <ListPost user={this.state.posts}/>
        
      </div>
    )
  }
}
