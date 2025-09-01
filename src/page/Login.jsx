import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Img from '../component/Img';
import RegImg from '../assets/regImg.png';
import SubHeading from '../component/SubHeading';
import Pragraph from '../component/Pragraph';
import Input from '../component/Input';
import Button from '../component/Button';
import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Tooltip from '@mui/material/Tooltip';
import { getAuth, signInWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import {RotatingSquare} from "react-loader-spinner"

const Reg = () => {
const [emailError, setEmailError] = useState(false)
const [emailRegexError, setEmailRegexError] = useState(false)
const [passwordError, setPasswordError] = useState(false)
const [credentialError, setCredentialError] = useState(false)
const [loder, setLoder] = useState(false)
const [passwordRegexError, setPasswordRegexError] = useState(false)
const [permissionError, setPermissionError] = useState(false);
const [permissionError1, setPermissionError1] = useState(false);
const [varifyError, setVarifyError] = useState(false)
const [varifyErr, setVarifyErr] = useState(false)
const [emailErrMsg, setEmailErrMsg] = useState({ tooltip: "", box: "" });
const [emailRegexErrMsg, setEmailRegexErrMsg] = useState({ tooltip: "", box: "" });
const [passwordErrMsg, setPasswordErrMsg] = useState({ tooltip: "", box: "" });
const [passwordRegexErrMsg, setPasswordRegexErrMsg] = useState({ tooltip: "", box: "" });
const [CredentialErrMsg, setCredentialErrMsg] = useState({ tooltip: "", box: "" });
const [varifyErrMsg, setVarifyErrMsg] = useState({ tooltip: "", box: "" });
const navigate = useNavigate();



// regData
const auth = getAuth();
const [regData, setRegData] = useState({
  email: '',
  password: ''
});

// ============================ handleChange ============================================
const handleChange = (e) => {
  const { name, value } = e.target;

  setRegData((prev) => ({
    ...prev, [name]: value
  }));
};

// ============================ handleClick ============================================
const handleSubmit = (e) => {
  e.preventDefault();
  
// email Validation
let email = regData.email.trim();
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!email) {
  setEmailError(true);
  setPermissionError(true);
  setEmailErrMsg({
    tooltip: "Please enter a email.",
    box: "Enter your email.",
  });
} else{
  if(emailRegex.test(email)){
    setEmailRegexError(false)
  }else{
    setEmailRegexError(true)
    setEmailRegexErrMsg({tooltip: "Please enter a  valid email.",  box: "Invalid djvgsdejubh."})
  }

}

  // Password Validation
let password = regData.password.trim();
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!password) {
    setPasswordError(true);
    setPermissionError(true);
    setPasswordErrMsg({
      tooltip: "Please enter a password.",
      box: "Enter a password.",
    });
  } else {
    if(passwordRegex.test(regData.password)){
      setPasswordRegexError(false)
    }else{
      setPasswordRegexError(true)
      setPasswordRegexErrMsg({tooltip: "Please enter a secure password at least 6 charecters.",  box: "password to weak."})
    }
  }

  // Firebase call only after validation success
  signInWithEmailAndPassword (auth, regData.email, regData.password)
  .then((userCredential) => {
    if(!userCredential.user.emailVerified){
      setVarifyErr(true)
      setVarifyErrMsg({box:'Varify your email.', tooltip:'Please check your inbox'})
    }else{
      setVarifyErr(false)
      setLoder(true)
      setVarifyError(true)
      setRegData({ email: "", password: "" });
      setTimeout(() => {
          setLoder(false);
          navigate("/home");
      }, 3000); 
    }
    })

    .catch((error) => {
      const errorCode = error.code;
      // const errorMeggage = error.message;
      console.log("errorCode", errorCode);
      
      setLoder(false)
      if (errorCode.includes("invalid-credential")) {
        setEmailError(true);
        setPasswordError(true);
        setPermissionError1(true);
        setCredentialError(true)
        setCredentialErrMsg({
          tooltip: "CredentialErrMsg", box: "CredentialErrMsg"
        })
        }else{
          if(errorCode.includes("too-many-requests")){
            
          }
       
      }

    });
};

// ================================= handleFocus ============================================

// === handleEmailFocus
const handleEmailFocus = () => {
  setEmailError(false); 
  setEmailRegexError(false); 
  // setPermissionError(true);
  setPasswordErrMsg({tooltip: "Please enter a password.", box: "Enter a password."});
};

const handleEmailBlur = () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if ((regData.email.trim() === "")) {        
    setEmailError(true); 
    setPermissionError(true);
    setEmailErrMsg({tooltip: "Please enter your email.", box: "Enter your email."});
  }else{
    if (emailRegex.test(regData.email)) {
      setEmailRegexError(false)
    } else {
      setEmailRegexError(true)
    }
  }
};

// === handlePasswordFocus
const handlePasswordFocus = () => {
      setPasswordError(false);
      setPasswordRegexError(false);
      // setPermissionError(true) ;
      setEmailErrMsg({tooltip: "Please enter your email.", box: "Enter your email."});
      setEmailRegexErrMsg({tooltip: "Please enter a valid email.", box: "Invalid email."});
};

const handlePasswordBlur = () => {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (regData.password.trim() === "") {
    setPasswordError(true); 
    setPermissionError(true);
    setPasswordErrMsg({tooltip: "Please enter a password.", box: "Enter a password."});
  }else{
    if(passwordRegex.test(regData.password)){
      setPasswordRegexError(false)
    }else{
      setPasswordRegexError(true)
      setPasswordRegexErrMsg({tooltip: "Please enter a secure password at least 6 charecters.", box: "password to weak."});
    }
  }
};


  return (
    <>
      <Box sx={{ flexGrow: 1 }}  
            style={{
                filter: loder ? "blur(5px)" : "none",
                pointerEvents: loder ? "none" : "auto", 
                transition: "filter 0.3s ease",
              }} >
   
      <Grid container style={{position: 'relative'}}>
        <Grid size={6}>
        <form >
          <div className='regRight' style={{position: "relative"}}>
            <div className='regRightText'>
              <SubHeading className="regHeading" text="Get started with easily login"/>
              <Pragraph className="regPra" text="Just login and you can enjoy it every Moment"/>
            </div>
            <div className='regRightInput-login'>

{/* ==================== emailError ========================== */}
            {emailError  && 
              <>
                {emailError && (
                  <Alert id="alert2" variant="outlined" severity="error"></Alert>
                )}

                {permissionError && (
                  <Tooltip title={emailErrMsg.tooltip} followCursor>
                    <Box className="textBox2">{emailErrMsg.box}</Box>
                  </Tooltip>
                )}
              </>
            }

{/* ==================== emailRegexError ========================== */}
            {emailRegexError  && 
              <>
                {emailRegexError && (
                  <Alert id="alert2" variant="outlined" severity="error"></Alert>
                )}

                {permissionError && (
                  <Tooltip title={emailRegexErrMsg.tooltip} followCursor>
                    <Box className="textBox2">{emailRegexErrMsg.box}</Box>
                  </Tooltip>
                )}
              </>
            }

{/* ==================== passwordError ========================== */}
            {passwordError && 
              <>
                {passwordError && (
                  <Alert id="alert3" variant="outlined" severity="error"></Alert>
                )}

                {permissionError && (
                  <Tooltip title={passwordErrMsg.tooltip} followCursor>
                    <Box className="textBox3">{passwordErrMsg.box}</Box>
                  </Tooltip>
                )}
              </>
            }

{/* ==================== passwordRegexError ========================== */}
            {passwordRegexError && 
              <>
                {passwordRegexError && (
                  <Alert id="alert3" variant="outlined" severity="error"></Alert>
                )}

                {permissionError && (
                  <Tooltip title={passwordRegexErrMsg.tooltip} followCursor>
                    <Box className="textBox3">{passwordRegexErrMsg.box}</Box>
                  </Tooltip>
                )}
              </>
            }

{/* ==================== credentialError ========================== */}
            {credentialError && 
              <>
                {credentialError && (
                  <Alert id="alert4" variant="outlined" severity="error"></Alert>
                )}

                {permissionError1 && (
                  <Tooltip title={CredentialErrMsg.tooltip} followCursor>
                    <Box className="textBox4">{CredentialErrMsg.box}</Box>
                  </Tooltip>
                )}
              </>
            }

{/* ==================== varifyErr ========================== */}
            {varifyErr && 
                <Tooltip title={varifyErrMsg.tooltip} followCursor>
                  <Box className="textBox4">{varifyErrMsg.box}</Box>
                </Tooltip>
            }
               

        <Input value={regData.email} name="email" onBlur={handleEmailBlur}
         onFocus={handleEmailFocus} onChange={handleChange} text="Email Address" type="email" variant="outlined" className=""/>

        <Input value={regData.password} name="password" onBlur={handlePasswordBlur} 
        onFocus={handlePasswordFocus}  onChange={handleChange} text="Password" type="password" variant="outlined" className=""/>
             
 </div>

        <Button type="submit" text="Contineu to Login" onClick={handleSubmit} className="regRightButtonLogin"/>

        {/* need an account */}
        <Link to="/login">
          You need an account ? <span>Sign up</span>
        </Link>
         
          </div>
      </form>
      
  </Grid>

        <Grid size={6}>
          <div className='regLeft'>
            <Img src={RegImg} alt={RegImg} className=""/>
          </div>
        </Grid>
      </Grid>
    </Box>
    {loder && (
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 9999 
      }}>
        <RotatingSquare
          visible={true}
          height="50"
          width="50"
          strokeWidth="2"
          color="red"
          ariaLabel="rotating-square-loading"
        />
      </div>
    )}
    
      {varifyError &&
    <div style={{ position: 'fixed', top:'55%', left:'50%',transform:'translate(-50%, -50%', zIndex:9999}}>
      <h1 style={{color:'white', backgroundColor:'red', padding:'8px 20px', fontSize:'16px', borderRadius:'2px'}}>"Your login was successful."</h1>
    </div>
    }

</>
  )
}
export default Reg

