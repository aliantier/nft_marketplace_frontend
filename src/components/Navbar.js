import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Wallet, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";
import { useWallet } from "../context/WalletContext";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isConnected, walletAddress, connectWallet, disconnectWallet } = useWallet();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    if (isConnected) {
      disconnectWallet();
    } else {
      setIsConnecting(true);
      await connectWallet();
      setIsConnecting(false);
    }
  };

  const links = [
    { name: "Home", path: "/" },
    { name: "Marketplace", path: "/marketplace" },
    { name: "Create", path: "/create" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar glass">
      <Link to="/" className="navbar-logo">
        NFTMarket
      </Link>

      {/* Desktop Menu */}
      <div className="desktop-menu">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`nav-link ${isActive(link.path) ? "active" : ""}`}
          >
            {link.name}
          </Link>
        ))}

        {isConnected ? (
          <div className="wallet-info">
            <div className="wallet-address">
              <Wallet size={18} />
              <span>
                {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
              </span>
            </div>
            <Button variant="secondary" onClick={disconnectWallet}>
              <LogOut size={18} /> Disconnect
            </Button>
          </div>
        ) : (
          <Button variant="primary" onClick={handleConnect}>
            {isConnecting ? "Connecting..." : (
              <>
                <Wallet size={18} /> Connect Wallet
              </>
            )}
          </Button>
        )}
      </div>

      {/* Mobile Toggle */}
      <div className="mobile-toggle">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-menu glass"
          >
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`nav-link ${isActive(link.path) ? "active" : ""}`}
              >
                {link.name}
              </Link>
            ))}

            {!isConnected && (
              <Button variant="primary" onClick={handleConnect}>
                <Wallet size={18} /> Connect Wallet
              </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
