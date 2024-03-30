// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import '../Css/singup.css';
import { Link, useNavigate } from "react-router-dom";
import auth from '../Js/firebase.js'
import { createUserWithEmailAndPassword,onAuthStateChanged } from "firebase/auth";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);
// creating account
function createaccount(email,password){
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log(userCredential);
        MySwal.fire({
          position: "center",
          title: "Account Created Successsfully",
          showConfirmButton: false,
          timer: 1500,

        });
      })
      .then(()=>{
        window.location.href='/signin';
      })
      .catch((error) => {
        MySwal.fire({
          position: "center",
          title: `${error.message}`,
          showConfirmButton: false,
          timer: 1500,

        });
      });
}

const Signup = () => {
  const [phone,setPhone] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [cpassword,setCPassword] = useState("");
  const Navigate = useNavigate();
  useEffect(()=>{
    onAuthStateChanged(auth, (user) => {
        if (user) {
          Navigate('/')
        }});
  },[])



  return (
    <>
      <div className="container background-color my-10">
      <div className="row my-4 py-10">
        <h1 className="text-center">
          <i className="fa-solid fa-user-plus"></i> Welcome
        </h1>
        <div className="col-12 col-lg-12 col-md-12 col-sm-12 d-flex justify-content-center bckgrnd">
          <form className="mt-10 mx-5">
            {/* <div
              className="alert alert-warning alert-dismissible fade show message"
              id="message"
              role="alert"
            >
              You should check in on some of those
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="alert"
                aria-label="Close"
              ></button>
            </div> */}
            <div className="mb-3">
              <input
                type="tel"
                className="form-control"
                id="phone"
                value={phone}
                placeholder="Enter Phone Number"
                aria-describedby="PhoneHelp"
                required
                onChange={(e)=>{setPhone(e.target.value)}}
              />
            </div>
            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                id="Emailid"
                value={email}
                placeholder="Email address"
                aria-describedby="emailHelp"
                required
                onChange={(e)=>{setEmail(e.target.value)}}
              />
            </div>
            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                value={password}
                placeholder="Enter a Password"
                id="Password"
                required
                onChange={(e)=>{setPassword(e.target.value)}}
              />
            </div>
            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                value={cpassword}
                placeholder="Confirm Password"
                id="Confirmpassword"
                required
                onChange={(e)=>{setCPassword(e.target.value) }}
              />
            </div>
            <div className="mb-3">
              <div id="emailHelp" className="form-text">
                Well never share your email with anyone else.
              </div>
            </div>
            <div>
              <label className="form-check-label" htmlFor="exampleCheck1"
                >Already have an Account?</label
              ><Link to="/signin" className="text-decoration-none"> Sign In</Link>
            </div>
            <div className="text-end mt-2">
              <Link to="/" type="submit" className="btn btn-secondary me-2">Cancel</Link>
              <button type="submit" className="btn btn-success submit" id="submit" onClick={(e)=>{
                e.preventDefault();
                createaccount(email,password)
              }}>
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    </>
  );
};

export default Signup;
