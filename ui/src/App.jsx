import { useState, useEffect } from 'react'
import './bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Headers from './components/Headers';
import HomePage from './Pages/HomePage';
import UserLoginPage from './Pages/UserLoginPage';
import UserRegisterPage from './Pages/UserRegisterPage';
import UserProfilePage from './Pages/UserProfilePage';
import Footer from './components/Footer';
import store from './redux/store';
import { Provider } from 'react-redux';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <Provider store={store}>
      <Router>
        <Headers />
              <main>


        <Routes>
          <Route path='/' element={< HomePage />} />
          <Route path='/user/login/' element={< UserLoginPage />} />
          <Route path='/user/register/' element={< UserRegisterPage />} />
          <Route path='/user/profile/' element={< UserProfilePage />} />


        </Routes>
               </main>
                           <Footer />
  

      </Router>
      </Provider>
    </div>
    </>
  )
}

export default App
