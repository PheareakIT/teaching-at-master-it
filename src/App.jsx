import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import  Contact from './pages/Contact'
import Content from './pages/Content'
import RootLayout from './templates/RootLayout'
import Course from './pages/Course'
import Admin from './pages/Admin'
import AdminLayout from './layouts/AdminLayout'
import DashboardLayout from './layouts/DashboardLayout'

function App() {
  return ( 
   <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout/>}>

          <Route path="/" element={<Home/>}></Route>
          <Route path="/content" element={<Content/>}></Route>
          <Route path="/contact" element={<Contact/>}></Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path="/course" element={<Course/>}></Route>


        </Route>

        <Route path="/" element={<AdminLayout/>}>
          <Route path="/admin" element={<Admin/>}></Route>
        </Route>



      </Routes>
    </BrowserRouter>
   
   </>

  )
}

export default App