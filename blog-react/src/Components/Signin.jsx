// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from 'react'
import '../Css/singup.css';
import { Link, useNavigate,  } from 'react-router-dom';
import auth from '../Js/firebase.js'
import {  signInWithEmailAndPassword,onAuthStateChanged } from "firebase/auth";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";


const MySwal = withReactContent(Swal);

const signinuser =(email,password)=>{

  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      // console.log(user);
      MySwal.fire({
        position: "center",
        title: "Login Successsfull",
        showConfirmButton: false,
        timer: 1500,

      });
    })

    .catch((error) => {
      MySwal.fire({
        position: "center",
        title:  `${error.message}`,
        showConfirmButton: false,
        timer: 1500,

      });

    });
}




const Signin = () => {
  const [email,setEmail] = useState('');
  const [password, setPassword]=useState('');
  const Navigate = useNavigate();
  useEffect(()=>{
    onAuthStateChanged(auth, (user) => {
        if (user) {
          Navigate('/')
        }});
  },[])
  

 
  
  return (
    <div>
      <div className="container background-color my-10">
      <div className="row my-4 py-10">
        <h1 className="text-center">
          <i className="fa-solid fa-user-plus"></i> Login
        </h1>
        <div className="col-12 col-lg-12 col-md-12 col-sm-12 d-flex justify-content-center bckgrnd">
          <form className="mt-10 mx-5">
            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                id="Emailid"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-describedby="emailHelp"
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="password"
                value={password}
                onChange={(e)=> setPassword(e.target.value)}
                className="form-control"
                placeholder="Enter a Password"
                id="Password"
                required
              />
            </div>
            <div>
              <label className="form-check-label" htmlFor="exampleCheck1"
                >New to Blog?</label
              ><Link to="/signup" className="text-decoration-none"> Sign up</Link>
            </div>
            <div className="text-end mt-2">
              <Link to="/" type="submit" className="btn btn-secondary me-2">Cancel</Link>
              <button type="submit" className="btn btn-success submit" id="submit" onClick={(e)=>{
                e.preventDefault();
                signinuser(email,password)}}>
                Signin
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Signin
