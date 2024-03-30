/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import NavBar from "./Navbar";
import { onAuthStateChanged } from "firebase/auth";
import auth from '../Js/firebase.js'
import { db } from "../Js/firebase.js";
import { doc, getDoc } from "firebase/firestore";

const BlogView = () => {
  const [posts, setPosts] = useState(null);
  const [loginid, setUid] = useState("");
  const { postId } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      onAuthStateChanged(auth, (user) => {
        if (!user) {
          Navigate("/");
        } else {
          setUid(user.uid);
        }
      });
      try {
        // for all posts
        const docRef = doc(db, "allposts", postId);
        const docSnap = await getDoc(docRef);

        // for own posts

        const docRef2 = doc(db,loginid, postId);
        const docSnap2 = await getDoc(docRef2);
    if (docSnap.exists()) {
      const postData = docSnap.data();
    //   console.log(postData);
      // Check if postData is not null or undefined
            if (postData) {
              setPosts([postData]); // Wrap postData in an array
            } else {
              console.log("Post data is null or undefined");
            }
    }
    else if(docSnap2.exists()){
      const postData = docSnap2.data();
      //   console.log(postData);
        // Check if postData is not null or undefined
              if (postData) {
                setPosts([postData]); // Wrap postData in an array
              } else {
                console.log("Post data is null or undefined");
              }
    }
    else{
      console.log("no document");
    }
  } catch (error) {
    console.error("Error fetching post:", error);
  }
};

    fetchData();
  }, [postId,loginid]);

  return (
    <div>
      <NavBar />
      <div className="container">
        {Array.isArray(posts) && posts.length > 0 ? (
          posts.map((val, index) => (
            <div key={index}>
              <div className="row mt-5">
                <div className="col-12 col-lg-12 col-md-12 col-sm-12">
                  <h1 className="text-uppercase">{val.Title}</h1>
                </div>
              </div>
              <div className="row mt-3">
                <div className="col-12 col-lg-12 col-md-12 col-sm-12 d-flex justify-content-center">
                  <img src={"https://picsum.photos/1200/400"} className="img-fluid" alt="Post" />
                </div>
              </div>
              <div className="row mt-5">
                <div className="col-12 col-lg-12 col-md-12 col-sm-12 d-flex justify-content-center">
                  <p>
                    {val.Desc}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <h1 className="text-center mt-10">Post not found</h1>
        )}
      </div>
    </div>
  );
};

export default BlogView;
