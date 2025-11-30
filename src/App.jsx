
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import ResumeGenerator from './pages/ResumeGenerator'
import UserForm from './pages/UserForm'
import History from './pages/History'
import Pnf from './pages/Pnf'
import Header from './components/Header'
import Footer from './components/Footer'
import ViewResume from './pages/Viewresume'




function App() {
  

  return (
    <>
    <Header/>
    <Routes>
<Route path='/' element={<LandingPage/>}/>
<Route path='/resume' element={<ResumeGenerator/>}/>
<Route path='/form' element={<UserForm/>}/>
<Route path='/history' element={<History/>}/>
{/* dynamic url are prefix with column,and dynamic value will stored in variable after column eg- :id */}
<Route path='/resume/:id/view' element={<ViewResume/>}/>
<Route path='/*' element={<Pnf/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
