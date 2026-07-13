import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
    const [uname, setUname] = useState("");
    const [pswd, setPswd] = useState("");
    const [empinfo, setInfo] = useState([]);
    const [ch, setCh] = useState(0);

    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:4500/employee")
            .then((res) => {
                console.log(res.data);
                setInfo(res.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, [ch,setCh]);

    function logincheck() {

    
        if (uname === "admin" && pswd === "admin@1234") {
            alert("Admin Login Success");
            navigate("/Viewall");
            return;
        }

        
        const emp = empinfo.find(
            (e) => e.email === uname && e.pswd === pswd
        );

        if (emp) {
            alert("Employee Login Success");
            navigate("/showemp/" + emp.id);
        } else {
            alert("Employee Details Not Found");
        }
    }

    return (
        <div>

            <h1 style={{ textAlign: "center" }}>
                <b>NEW EMPLOYEE REGISTRATION</b>
            </h1>

            <hr />

            <div className="row justify-content-center">

                <div className="col-md-8">

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white text-center">

                            <form
                                name="formlogin"
                                className="alert alert-danger"
                            >

                                <h2>Employee Login</h2>

                                <label>Enter your USERNAME</label>
                                <input
                                    type="text"
                                    name="txtname"
                                    placeholder="Enter username"
                                    onChange={(e) => setUname(e.target.value)}
                                />

                                <br />
                                <br />

                                <label>Enter your password</label>
                                &nbsp;&nbsp;

                                <input
                                    type="password"
                                    name="txtpswd"
                                    placeholder="Enter passcode"
                                    onChange={(e) => setPswd(e.target.value)}
                                />

                                <br />
                                <br />

                                <input
                                    type="button"
                                    value="Submit"
                                    onClick={logincheck}
                                />

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;