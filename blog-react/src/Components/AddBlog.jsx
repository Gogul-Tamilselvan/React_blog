// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import "../Css/addblog.css";
import { Link, useNavigate } from "react-router-dom";
import auth from "../Js/firebase.js";
import { onAuthStateChanged } from "firebase/auth";
import { collection, addDoc,serverTimestamp } from "firebase/firestore";
import {db} from '../Js/firebase.js'
import { getStorage,ref as r1, uploadBytes } from 'firebase/storage';
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";



const MySwal = withReactContent(Swal);
const storage = getStorage();

async function AddData(user,title, desc, image){
  try {
    const uniqueId = Math.random().toString(36).substring(7);
    // Upload the image to Firebase Storage
    const storageRef = r1(storage, `images/${uniqueId}`);
    await uploadBytes(storageRef, image);


    // for time
    const timestamp = serverTimestamp();

    // storing blog data seperately
   await addDoc(collection(db, user), {
      Title:title,
      Desc:desc,
      Image:`${uniqueId}`,
      createdAt: timestamp,
    })
    await addDoc(collection(db, "allposts"), {
      Title:title,
      Desc:desc,
      Image:`${uniqueId}`,
      createdAt: timestamp,
    })
  // await set(r2(dse, `allposts`), {
  //   Title:title,
  //   Desc:desc,
  //   Image:`${uniqueId}`
  // })
  .then(()=>{
    MySwal.fire({
      position: "center",
      title: "Post Added Successfully",
      showConfirmButton: false,
      timer: 1500,
    });
window.location.href='/';
  });
  }
  catch (e) {
    MySwal.fire({
      position: "center",
      title: `${e.message}`,
      showConfirmButton: false,
      timer: 1500,

    });
  }

}

const AddBlog = () => {
  const Navigate = useNavigate();
  const [user,setUser] = useState("");
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");


  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (!user) {
        Navigate("/");
      }
      else{
        setUser(user.uid)
      }
    });
  }, []);

  const handleTitleChange = (e) => {
    e.preventDefault();
    console.log(e.target.value);
    setTitle(e.target.value);
  };

  const handleDescChange = (e) => {
    e.preventDefault();
    console.log(e.target.value);
    setDesc(e.target.value);
  };
  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0];
    if (selectedImage) {
      setImage(selectedImage);
    }
    
  };

  return (
    <div>
      <div className="container">
        <div className="row d-flex justify-content-center">
          <div className="col-10 col-lg-6 col-md-6 col-sm-10 d-flex flex-column gap-2 mt-20">
            <h1>Add Blog</h1>
            <label htmlFor="formFile">Add Image: </label>
            <input
              className="form-control"
              accept="image/*"
              type="file"
              id="formFile"
              onChange={handleImageChange}
            />
            {image && (
              <div>
                <h3>Preview:</h3>
                <img src={URL.createObjectURL(image)} alt="Uploaded" style={{ maxWidth: "100%" }} />
              </div>
            )}
            <label htmlFor="titleInput">Add Title: </label>
            <input
              type="text"
              value={title}
              className="form-control"
              placeholder="Enter a title"
              id="titleInput"
              onChange={handleTitleChange}
            />

            <label htmlFor="descTextArea">Add Description: </label>
            <textarea
              className="form-control"
              value={desc}
              id="descTextArea"
              rows="3"
              placeholder="Add a description here"
              onChange={handleDescChange}
            ></textarea>

            <div className="d-flex justify-content-end gap-3">
              <Link to={'/'} className="btn btn-secondary">Cancel</Link>
              <button className="btn btn-success" onClick={(e)=>{
                e.preventDefault();
                AddData(user,title, desc, image);
              }} >Add Blog</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBlog;
