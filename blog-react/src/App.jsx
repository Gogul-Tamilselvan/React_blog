import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddBlog from './Components/AddBlog'
import Blogs from './Components/Blogs'
import Signin from './Components/Signin'
import Signup from './Components/Signup'
import Profile from './Components/Profile';
import BlogView from './Components/BlogView';



function App() {
  
  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Blogs/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/signin' element={<Signin/>}/>
      <Route path='/addblog' element={<AddBlog/>}/>
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/blogview/:postId' element={<BlogView/>}/>
     </Routes>
     </BrowserRouter>
    </>
  )
}


export default App
