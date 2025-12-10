
import React from 'react';
import Home from './Pages/Home/Home';
import About from './Pages/Home/About';
import Features from './Pages/Home/Features';
import Appinterface from './Pages/Home/Appinterface';
import Downloadapp from './Pages/Home/Downloadapp';
import Useofapp from './Pages/Home/Useofapp';
import Team from './Pages/Home/Team';
import Customers from './Pages/Home/Customers';
import Blog from './Pages/Home/Blog';
import Footer from './Pages/Home/Footer';
import { Routes, Route } from 'react-router-dom';
import Blogmainpage from './Pages/Blog/Blogmainpage';
import Blogsdetailsmainpg from './Pages/Blog/Blogsdetailsmainpg';
import PostDetails from './Pages/Blog/postDetails';
import PostDetailsmainpg from './Pages/Blog/PostDetailsmainpg';
import Signin from './Pages/Home/login'
import Signup from './Pages/Home/Signup'


const App = () => {
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <About />
              <Features />
              <Appinterface />
              <Downloadapp />
              <Useofapp />
              <Team />
              <Customers />
              <Blog />
              <Footer />
            </>
          }
        />

        <Route path='/signin' element={<Signin />} />
        <Route path='/signup' element={<Signup />} />

        {/* Blog Page */}
        <Route path="/blog" element={<Blogmainpage />} />
         <Route path="/blogdetails/:id" element={<Blogsdetailsmainpg />} />
         <Route path="/postdetails/:id" element={<PostDetailsmainpg />} />
        

      </Routes>



    </div>
  );
};

export default App;
