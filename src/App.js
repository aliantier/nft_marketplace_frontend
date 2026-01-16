import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home/Home';
import Marketplace from './pages/Marketplace/Marketplace';
import NFTDetails from './pages/NFTDetails/NFTDetails';
import Create from './pages/Create/Create';
import { WalletProvider } from './context/WalletContext';
import { NFTProvider } from './context/NFTContext';
import './App.css';

import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <WalletProvider>
      <NFTProvider>
        <Router>
          <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Toaster position="top-center" />
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/nft/:id" element={<NFTDetails />} />
              <Route path="/create" element={<Create />} />
            </Routes>
            <Footer />
          </div>
        </Router>
      </NFTProvider>
    </WalletProvider>
  );
}

export default App;
