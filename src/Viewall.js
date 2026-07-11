import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Viewall() {
    const [emp, setEmployee] = useState([]);
    const [ch, setCh] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:4500/employee")
            .then((res) => {
                console.log(res.data);
                setEmployee(res.data);
            });
    }, [ch]);

    const delemployee = (id) => {
        axios.delete("http://localhost:4500/employee/" + id)
            .then((res) => {
                console.log("Employee Deleted");
                setCh(ch + 1);
            });
    };

    return (
        <div className="container mt-4">
            <h1 style={{ textAlign: "center" }}>
                <b>NEW EMPLOYEE REGISTRATION</b>
            </h1>

            <hr />

            <div style={{ textAlign: "center" }}>
              
                <Link to="/register" className='btn btn-primary bt-sm'>Register EMPLOYEE</Link>
                   &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
                <Link to="/viewall" className='btn btn-primary bt-sm'>View employee</Link>
                &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
                <Link to="/login" className="btn btn-danger bt-sm">Log-Out</Link>
                
            </div>

            <br />

            <table className="table table-success table-striped table-bordered">
                <thead>
                    <tr>
                        <th>Employee ID</th>
                        <th>Employee Name</th>
                        <th>Employee Job</th>
                        <th>Employee Salary</th>
                        <th>Employee Email</th>
                        <th>Employee Password</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        emp.map((e) => (
                            <tr key={e.id}>
                                <td>{e.id}</td>
                                <td>{e.ename}</td>
                                <td>{e.job}</td>
                                <td>{e.salary}</td>
                                <td>{e.email}</td>
                                <td>{e.pswd}</td>

                                <td>
                                    <input
                                        type="button"
                                        value="Delete"
                                        className="btn btn-danger btn-sm me-2"
                                        onClick={() => delemployee(e.id)}
                                    />

                                    <input
                                        type="button"
                                        value="View"
                                        className="btn btn-info btn-sm me-2"
                                        onClick={() => navigate("/viewone/" + e.id)}
                                    />

                                    <input
                                        type="button"
                                        value="Modify"
                                        className="btn btn-success btn-sm"
                                        onClick={() => navigate("/mod/" + e.id)}
                                    />
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}

export default Viewall;