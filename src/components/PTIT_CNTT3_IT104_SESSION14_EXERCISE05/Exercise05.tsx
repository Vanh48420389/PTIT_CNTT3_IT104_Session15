import React, { Component } from "react";

type Student = {
  id: string;
  name: string;
  dob: string;
  email: string;
  status: "active" | "inactive";
};

type State = {
  students: Student[];
};

export default class Exercise05 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      students: [
        {
          id: "SV001",
          name: "Nguyễn Văn A",
          dob: "21/12/2023",
          email: "nva@gmail.com",
          status: "active",
        },
        {
          id: "SV002",
          name: "Nguyễn Thị B",
          dob: "21/11/2022",
          email: "ntb@gmail.com",
          status: "inactive",
        },
      ],
    };
  }

  render() {
    return (
      <div>
        <h2>Quản lý sinh viên</h2>

        <div>
          <button>Thêm mới sinh viên</button>
          <select>
            <option>Sắp xếp theo tuổi</option>
            <option>Tăng dần</option>
            <option>Giảm dần</option>
          </select>
          <input type="text" placeholder="Tìm kiếm theo tên hoặc email" />
        </div>

        <table border={1} cellPadding={5} cellSpacing={0} width="100%">
          <thead>
            <tr>
              <th>STT</th>
              <th>Mã sinh viên</th>
              <th>Tên sinh viên</th>
              <th>Ngày sinh</th>
              <th>Email</th>
              <th>Trạng thái</th>
              <th>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {this.state.students.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.dob}</td>
                <td>{student.email}</td>
                <td>
                  {student.status === "active"
                    ? "Hoạt động"
                    : "Ngừng hoạt động"}
                </td>
                <td>
                  <button>Chi tiết</button>
                  <button>Sửa</button>
                  <button>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div>
          <button>{"<"}</button>
          <button>1</button>
          <button>2</button>
          <button>3</button>
          <button>4</button>
          <button>{">"}</button>
        </div>
      </div>
    );
  }
}
