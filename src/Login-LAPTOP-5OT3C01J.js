import{useState}from "react";
import{Link,useNavigate} from "react-router-dom";
function Login()
{
    const[email,setEmail]=useState("");
    const[pswd,setPswd]=useState("");
    const navigate=useNavigate();
    function logincheck()
    {
        if(email==="rishwa@gmail.com"&&pswd==="qwerty")
        {
            alert("Login Suceess");
            navigate("/addemp");
        }
            else
            {
                alert("wrong email od passcode");
            }
        }
    
    return(
        <div>
            <div className='row'>
                <div className='col-md-3'></div>
                <div className="col-md-6">
                    <div className="main-container">
                    
                    <div className="card" style={{width:"500px"}}>
                        <div className="card-header">
                        <div className="row">
                            <div className="col-md-12">
                                <h1><b><i>Login Here</i></b></h1>
                           </div>
                        </div>       
                           
                        <div className="card-body">
                        
            
            
             <label>Enter your Email</label>&nbsp;&nbsp;
             <input type="text" name="txtmail" className="form-control"placeholder="Enter email" onChange={(e)=>setEmail(e.target.value)}/>
             <br></br>
             
             <label>Enter your password</label>&nbsp;&nbsp;
             <input type="password" name="txtpswd" className="form-control"placeholder="Enter passcode"onChange={(e)=>setPswd(e.target.value)}/>
             < br></br>
           
             <input type="button" value="submit" className="btn btn-danger"onClick={logincheck}/>
             </div>
             </div>
             </div>
             <div className="col-md-3"></div>
             </div>
             </div>
        </div> 
       
        
     </div>
    );
}
export default Login;