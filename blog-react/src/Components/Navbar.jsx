/* eslint-disable no-unused-vars */
import React, { useEffect, useState} from "react";
import "../Css/Navbar.css";
import {  Link, useNavigate } from "react-router-dom";
import Signup from "./Signup";
import Signin from "./Signin";
import { signOut,onAuthStateChanged } from "firebase/auth";
import auth from '../Js/firebase.js'
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

function signout(setUid){
  setUid("");
  signOut(auth)
  .then(() => {
    MySwal.fire({
      position: "center",
      title: "Logout Successfull",
      showConfirmButton: false,
      timer: 1500,

    });
  })
  .catch((error) => {
    console.log(error.message);
  });
}

const NavBar = () => {
  const [loginid,setUid] = useState("");
  const Navigate = useNavigate();

  useEffect(()=>{
    onAuthStateChanged(auth, (user) => {
      if (!user) {
        Navigate("/");
      }
      else{
        setUid(user.uid)
      }});

  },[])



  return (
    <>
      <div className="">
        <nav className="navbar navbar-expand-lg navbar-dark ">
          <div className="container-fluid">
            <Link to='/' className="navbar-brand">
              <img
                src="logo.png"
                height="28"
                alt="MyBlog"
              />
            </Link>
            <button
              type="button"
              className="navbar-toggler"
              data-bs-toggle="collapse"
              data-bs-target="#navbarCollapse"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarCollapse">
              <div className="navbar-nav">
                <Link to="/" className="nav-item nav-link active">
                  Home
                </Link>
                <Link to="/profile" className="nav-item nav-link">
                  Your Posts
                </Link>
              </div>
              {!loginid && (
                <div className="navbar-nav ms-auto">
                  <Link to="/signup" className="nav-item nav-link">
                    Login
                  </Link>
                </div>
              )}
              {loginid && (
                <div className="navbar-nav ms-auto">
                  <button
                    className=" btn btn-danger "
                    onClick={()=>{
                      signout(setUid)
                    }}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default NavBar;
