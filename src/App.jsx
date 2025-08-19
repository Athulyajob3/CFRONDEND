 import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import Landing from './pages/Landing'
import ResumeGeneratorPage from './pages/ResumeGeneratorPage'
import Form from './Components/Form'
import History from './pages/History'
import PageNotFound from './pages/PageNotFound'

 
import Edit from './Components/Edit'
import Preview from './Components/Preview'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/resumeGenerator' element={<ResumeGeneratorPage />} />
        <Route path='/form' element={<Form />} />
        <Route path='/history' element={<History />} />

        
        <Route path='/edit/:resumeId' element={<Edit />} />
        <Route path='/preview/:resumeId' element={<Preview />} />

        <Route path='*' element={<PageNotFound />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
