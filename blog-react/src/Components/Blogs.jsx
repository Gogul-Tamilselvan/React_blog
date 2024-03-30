/* eslint-disable no-unused-vars */
import React, { createContext, useContext, useEffect, useState } from "react";
import "../Css/blog.css";
import NavBar from "./Navbar";
import { Outlet, Link } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import auth from "../Js/firebase.js";
import { db } from "../Js/firebase.js";
import { getDatabase, ref as r2, get } from "firebase/database";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { collection, query, getDocs, orderBy } from "firebase/firestore";

const dse = getDatabase();
const MySwal = withReactContent(Swal);

const Blogs = () => {
  const [loginid, setUid] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const q = query(collection(db, "allposts"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);

        // Process each document in the query snapshot
        const fetchedPosts = querySnapshot.docs.map((doc) => {
          // Retrieve the document ID
          const docId = doc.id;
          // Retrieve the document data
          const docData = doc.data();
          // Combine the document ID and document data into a single object
          return { id: docId, ...docData };
        });

        // Set the state with the array of posts, each containing the document ID
        setPosts(fetchedPosts);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();

    onAuthStateChanged(auth, (user) => {
      if (user) {
        setUid(user.uid);
      } else {
        setUid("");
      }
    });
  }, []);

  return (
    <>
      <NavBar />
      <div className="container ">
        <div className="d-flex justify-content-between">
          <h1>Recent Posts</h1>
          {loginid && (
            <Link to="/addblog" className="btn btn-success mt-5">
              Add Blog
            </Link>
          )}
        </div>
        {!loginid && 
        (<div className="alert alert-danger text-center" role="alert">
        Login Required to View Posts.
        </div>)}
        <div className="row mt-5">

          {posts.map((post) => (
            <div
              key={post.id}
              className="col-6 col-lg-3 col-md-4 col-sm-6 mb-2"
            >
              <div className="card">
                <img
                  src={`https://firebasestorage.googleapis.com/v0/b/react-blog-50fc7.appspot.com/o/images%2F${post.Image}?alt=media&token=0ac8f082-0497-45a1-9782-fa10ad7a95df`}
                  className="card-img-top"
                  alt={`${post.Title}`}
                  style={{ width: "100%", height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h4>{post.Title}</h4>
                  <p className="card-text">{post.Desc.substring(0, 15)+"..."}</p>
                  <div>
                    <Link to={`/blogview/${post.id}`} className="btn btn-light" type="button">
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Blogs;
