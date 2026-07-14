import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Main from './pages/Main';
import Header from './templates/Header';
import { Menu } from './templates/Menu';

import './App.css'
import Fotter from './templates/Footer';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import UserDetailPage from './pages/UserDetailPage';
import CraeteProduct from './pages/CraeteProduct';
import EditProduct from './pages/EditProduct';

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
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<SignUp />} />
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/detail' element={<UserDetailPage />} />
            <Route path='/add-product' element={<CraeteProduct />} />

            <Route path='/edit-product/:id' element={<EditProduct />} />
          </Routes>
        </div>
        <Fotter />
      </div>
    </BrowserRouter>

  );
}

export default App;
