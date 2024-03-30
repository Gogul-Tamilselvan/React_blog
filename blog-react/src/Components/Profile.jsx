import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import NavBar from "./Navbar";
import { onAuthStateChanged } from "firebase/auth";
import auth from "../Js/firebase.js";
import { db } from "../Js/firebase.js";
import { collection, query, getDocs, orderBy } from "firebase/firestore";

const Blogs = () => {
  const [loginid, setUid] = useState("");
  const [posts, setPosts] = useState([]);
  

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
        const q = query(collection(db, loginid), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);

        // Process each document in the query snapshot
        const fetchedPosts = querySnapshot.docs.map((doc) => {
          // Retrieve the document ID
          const docId = doc.id;
          // Retrieve the document data
          const docData = doc.data();
          // console.log(docData);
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
  }, [loginid]);

  return (
    <>
       <NavBar />
      <div className="container ">
        <div className="d-flex justify-content-between">
          <h1>Your Posts</h1>
          {loginid && (
            <Link to="/addblog" className="btn btn-success mt-5">
              Add Blog
            </Link>
          )}
        </div>
        {Array.isArray(posts) && posts.length > 0 ? (
          <div className="row mt-5">
            {posts.map((post) => (
              <div key={post.id} className="col-6 col-lg-3 col-md-4 col-sm-6 mb-2">
                <div className="card">
                  <img
                    src={`https://firebasestorage.googleapis.com/v0/b/react-blog-50fc7.appspot.com/o/images%2F${post.Image}?alt=media&token=0ac8f082-0497-45a1-9782-fa10ad7a95df`}
                    className="card-img-top"
                    alt="green iguana"
                    style={{ width: "100%", height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h4>{post.Title}</h4>
                    <p className="card-text">{post.Desc.substring(0, 12)}</p>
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
        ) : (
          <h1 className="text-center mt-10">Post not found</h1>
        )}
      </div>
    </>
  );
};

export default Blogs;
