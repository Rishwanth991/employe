import { useState } from "react";
import {Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {


const navigate = useNavigate();

const [emp, setEmp] = useState({
    id: "",
    ename: "",
    job: "",
    salary: "",
    email: "",
    pswd: ""
});

const registerEmployee = () => {

    axios.post("http://localhost:4500/employee", emp)
        .then(() => {
            alert("Employee Registered Successfully");
            navigate("/viewall");
        })
        .catch((err) => {
            console.log(err);
            alert("Registration Failed");
        });
};

return (
       <div>
             <h1 style={{textAlign:"center"}}><b>NEW  EMPLOYEE REGISTRATION</b></h1>
            <hr/>
            <p style={{textAlign:"center"}}>
                <Link to="/login" className='btn btn-primary bt-sm'>Login portal</Link>
                &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
                <Link to="/register" className='btn btn-primary bt-sm'>Register EMPLOYEE</Link>
                   &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
                <Link to="/viewall" className='btn btn-primary bt-sm'>View employee</Link>
                
    <div className="container mt-5">

        <div className="row justify-content-center">

            <div className="col-md-8">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white text-center">
                        <h3>Employee Registration Form</h3>
                    </div>

                    <div className="card-body">

                        <div className="row mb-3">

                            <div className="col-md-6">
                                <label>Employee Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Employee Name"
                                    value={emp.ename}
                                    onChange={(e) =>
                                        setEmp({ ...emp, ename: e.target.value })
                                    }
                                />
                            </div>

                            <div className="col-md-6">
                                <label>Employee ID</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Employee ID"
                                    value={emp.id}
                                    onChange={(e) =>
                                        setEmp({ ...emp, id: e.target.value })
                                    }
                                />
                            </div>

                        </div>

                        <div className="row mb-3">

                            <div className="col-md-6">
                                <label>Job Role</label>

                                <select
                                    className="form-control"
                                    value={emp.job}
                                    onChange={(e) =>
                                        setEmp({ ...emp, job: e.target.value })
                                    }
                                >
                                    <option value="">Select Role</option>
                                    <option value="HR Manager">HR Manager</option>
                                    <option value="Tester">Tester</option>
                                    <option value="Developer">Developer</option>
                                </select>
                            </div>

                            <div className="col-md-6">
                                <label>Salary</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Salary"
                                    value={emp.salary}
                                    onChange={(e) =>
                                        setEmp({ ...emp, salary: e.target.value })
                                    }
                                />
                            </div>

                        </div>

                        <div className="row mb-3">

                            <div className="col-md-6">
                                <label>Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter Email"
                                    value={emp.email}
                                    onChange={(e) =>
                                        setEmp({ ...emp, email: e.target.value })
                                    }
                                />
                            </div>

                            <div className="col-md-6">
                                <label>Password</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Enter Password"
                                    value={emp.pswd}
                                    onChange={(e) =>
                                        setEmp({ ...emp, pswd: e.target.value })
                                    }
                                />
                            </div>

                        </div>

                        <div className="text-center">
                            <button
                                className="btn btn-success"
                                onClick={registerEmployee}
                            >
                                Register
                            </button>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>
    </p>
    </div>
);

}

export default Register;
