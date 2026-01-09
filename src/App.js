import './App.css';
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Home from './Pages/Home';
import Category from './Pages/Category';
import Membership from './Pages/Membership';
import Trainer from './Pages/Trainer';
import About from './Pages/About';
import 'primereact/resources/themes/saga-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import Footer from './Component/Footer';
import Navbar from './Component/Navbar';



function App() {
  return (
    <div className='App'>
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/category" element={<Category />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/trainer" element={<Trainer />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </Router>
    </div>
  );
}

export default App;
