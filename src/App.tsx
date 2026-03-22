
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import BookRequest from './Pages/BookRequest'
import Services from './Pages/Services'
import Contact from './Pages/Contact'
import EventFeedBack from './Pages/EventFeedBack'
import Navigational from './Navigational'

import About from './Pages/Abouts'

function App() {


  return (
    <>

    <BrowserRouter>
    <Navigational/>

    <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/Home' element={<Home/>}/>
      <Route path='/About' element ={<About/>}/>
      <Route path ='/Services' element={<Services/>}/>
      <Route path = '/Contact' element ={<Contact/>}/>
      <Route path = '/BookRequest' element={<BookRequest/>}/>
      <Route path ='/EventFeedback' element={<EventFeedBack/>}/>

    </Routes>
    
    </BrowserRouter>
      
    </>
  )
}

export default App
