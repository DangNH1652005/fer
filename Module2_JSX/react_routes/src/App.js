import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Main from './pages/Main';
import Aside from './templates/Aside';
import Header from './templates/Header';
import { Menu } from './templates/Menu';

import './App.css'
import Fotter from './templates/Footer';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import Login from './pages/Login';
import SignUp from './pages/SignUp';

function App() {
  return (
    <BrowserRouter>
      <div className='container'>
        <Header />
        <Menu />
        <div className='row'>
          <Routes>
            <Route path='/' element={<Main />} />
            <Route path='/home' element={<Main />} />
            <Route path='/about' element={<AboutUs />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/signin' element={<Login />} />
            <Route path='/signup' element={<SignUp />} />
          </Routes>
          <Aside />
        </div>
        <Fotter />
      </div>
    </BrowserRouter>

  );
}

export default App;
