import './App.scss';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useEffect } from 'react';
import Home from "./pages/Home/Home";
import Aos from "aos";
import "aos/dist/aos.css";
import Login from './pages/LogIn/Login';
import Signup from './pages/SignUp/Signup';
import PricingPage from './pages/Pricing/PricingPage';
import Vpn from './pages/VPN/Vpn';
import NologVpn from './pages/nologvpn/NologVpn';
import Support from './pages/Support/Support';
import ScrollToTop from './ScrollToTop';

function App() {

  useEffect(() => {
    Aos.init({
      duration: 1500,
      once: true,
    });
  }, []);

  return (
    <Router>
    <ScrollToTop />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/pricing' element={<PricingPage />} />
      <Route path='/vpn' element={<Vpn />} />
      <Route path='/nolog' element={<NologVpn />} />
      <Route path='/support' element={<Support />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </Router>
  );
}

export default App;
