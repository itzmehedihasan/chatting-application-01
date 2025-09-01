import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Img from '../component/Img';
import RegImg from '../assets/regImg.png';
import SubHeading from '../component/SubHeading';
import Pragraph from '../component/Pragraph';
import Input from '../component/Input';
import Button from '../component/Button';
import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Tooltip from '@mui/material/Tooltip';
import { getAuth, createUserWithEmailAndPassword, sendEmailVerification, signInWithPopup, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import {RotatingSquare} from "react-loader-spinner"
import { FcGoogle } from "react-icons/fc";
import { SiFacebook } from "react-icons/si";
import { BsPhoneFill  } from "react-icons/bs";

const Reg = () => {
const [emailError, setEmailError] = useState(false)
const [emailRegexError, setEmailRegexError] = useState(false)
const [fullNameError, setFullNameError] = useState(false)
const [passwordError, setPasswordError] = useState(false)
const [varifyyErr, setVarifyError] = useState(false)
const [loder, setLoder] = useState(false)
const [passwordRegexError, setPasswordRegexError] = useState(false)
const [permissionError, setPermissionError] = useState(false);
const [fullnameErrMsg, setFullnameErrMsg] = useState({ tooltip: "", box: "" });
const [emailErrMsg, setEmailErrMsg] = useState({ tooltip: "", box: "" });
const [emailRegexErrMsg, setEmailRegexErrMsg] = useState({ tooltip: "", box: "" });
const [passwordErrMsg, setPasswordErrMsg] = useState({ tooltip: "", box: "" });
const [passwordRegexErrMsg, setPasswordRegexErrMsg] = useState({ tooltip: "", box: "" });
const navigate = useNavigate();



// regData
const auth = getAuth();
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider ();
const [regData, setRegData] = useState({
  email: '',
  fullName: '',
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
  
  // FullName Validation
  let fullName = regData.fullName.trim();

  if (!fullName) {
    setFullNameError(true);
    setPermissionError(true);
    setFullnameErrMsg({
      tooltip: "Please enter your FullName.", box: "Enter your name."});
  } else {
    setFullNameError(false);
  }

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
    setEmailRegexErrMsg({tooltip: "Please enter a  valid email.",  box: "Invalid email."})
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
  createUserWithEmailAndPassword(auth, regData.email,regData.password)
  .then((userCredential) => {
    sendEmailVerification(auth.currentUser)
    .then(() => {
      if(!userCredential.user.emailVerified){
          setLoder(true)
          setVarifyError(true);
          setRegData({ email: "", password: "" });
          setTimeout(() => {
            setLoder(false);
            navigate("/login");
          }, 5000); 
        }
      });
  })
  .catch((error) => {
      const errorCode = error.code;
      // const errorMeggage = error.message;
      setLoder(false)
      if (errorCode.includes("already")) {
        setEmailError(true);
        setPermissionError(true);
        setEmailErrMsg({
          tooltip: "This email already in use.",
          box: "Email already in use.",
        });
      }

      if (errorCode.includes("weak")) {
        setPasswordRegexError(false)
        setPasswordError(true);
        setPermissionError(true);
        setPasswordErrMsg({
          tooltip: "Password should be at least 6 characters",
          box: "password to Weak.",
        });
      }
    });
};

// ================================= handleFocus ============================================

// === handleFullNameFocus
const handleFullNameFocus = () => {          
      setFullNameError(false); 
      setPermissionError(true);
      setEmailErrMsg({tooltip: "Please enter a email.", box: "Enter your email."});
      setEmailRegexErrMsg({tooltip: "Please enter a valid email.", box: "Invalid password."});
      setPasswordErrMsg({tooltip: "Please enter a password.", box: "Enter a password."});
    };

const handleFullNameBlur = () => {            
    if (regData.fullName.trim() === "") {
      setFullNameError(true); 
      setPermissionError(true);
      setFullnameErrMsg({tooltip: "Please enter your FullName.", box: "Enter your name."});
    }
  };

// === handleEmailFocus
const handleEmailFocus = () => {
  setEmailError(false); 
  setEmailRegexError(false); 
  setPermissionError(true);
  setFullnameErrMsg({tooltip: "Please enter your FullName.", box: "Enter your name."});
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
      setPermissionError(true) ;
      setFullnameErrMsg({tooltip: "Please enter your fullname.", box: "Enter your name."});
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

// =========================handleSignIn ==============================
let handleGoogleSignIn = ()=>{
signInWithPopup(auth, googleProvider)
.then(() => {
  navigate("/home")
})
}

let handleFacebookSignIn = ()=>{
signInWithPopup(auth, facebookProvider)
.then(() => {
  navigate("/home")
})
}
// let handlePhoneSignIn = ()=>{
// signInWithPopup(auth, provider)

// }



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
              <SubHeading className="regHeading" text="Get started with easily register"/>
              <Pragraph className="regPra" text="Free register and you can enjoy it"/>
            </div>
            <div className='regRightInput'>                   

{/* ==================== fullNameError ========================== */}
            {fullNameError && 
              <>
                {fullNameError && (
                  <Alert id="alert1" variant="outlined" severity="error"></Alert>
                )}

                {permissionError && (
                  <Tooltip title={fullnameErrMsg.tooltip} followCursor>
                    <Box className="textBox1">{fullnameErrMsg.box}</Box>
                  </Tooltip>
                )}
              </>
            }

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

        <div className='regRightIcon'>
          <div className='google' onClick={handleGoogleSignIn}><FcGoogle size={30}/></div>
          <div className='facebook' onClick={handleFacebookSignIn}><SiFacebook size={30} color='	#1877F2'/></div>
          {/* <div className='phone' onClick={handlePhoneSignIn}><BsPhoneFill size={30} color='#009688'/></div> */}
        </div>

        <Input value={regData.fullName} name="fullName" onBlur={handleFullNameBlur}
        onFocus={handleFullNameFocus} onChange={handleChange} text="FullName" type="text" variant="outlined" className=""/>

        <Input value={regData.email} name="email" onBlur={handleEmailBlur}
         onFocus={handleEmailFocus} onChange={handleChange} text="Email Address" type="email" variant="outlined" className=""/>

        <Input value={regData.password} name="password" onBlur={handlePasswordBlur} 
        onFocus={handlePasswordFocus}  onChange={handleChange} text="Password" type="password" variant="outlined" className=""/>
             
 </div>

        <Button type="submit" text="Sign in" onClick={handleSubmit} className="regRightButton"/>

        {/* have account */}
        <Link to="/login">
          Already  have an account ? <span>Sign in</span>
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
    {varifyyErr &&
    <div style={{ position: 'fixed', top:'55%', left:'50%',transform:'translate(-50%, -50%', zIndex:9999}}>
      <h1 style={{color:'white', backgroundColor:'red', padding:'8px 20px', fontSize:'16px', borderRadius:'2px'}}>"Please verify your email account."</h1>
    </div>
    }

</>
  )
}
export default Reg


