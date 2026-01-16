import React, { createContext, useState, useContext } from 'react';
import { toast } from 'react-hot-toast';

const WalletContext = createContext();

export const useWallet = () => useContext(WalletContext);

export const WalletProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState(null);
  const [balance, setBalance] = useState(0);

  const checkIfWalletIsConnected = async () => {
    try {
      if (!window.ethereum) return;
      
      // Wait a bit for MetaMask to initialize
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const accounts = await window.ethereum.request({ method: 'eth_accounts' });
      if (accounts.length) {
        setWalletAddress(accounts[0]);
        setIsConnected(true);
        updateBalance(accounts[0]);
      }
    } catch (error) {
      console.error("Error checking wallet connection:", error);
    }
  };

  const updateBalance = async (address) => {
    try {
      const balanceHex = await window.ethereum.request({
        method: 'eth_getBalance',
        params: [address, 'latest'],
      });
      const balanceEth = parseInt(balanceHex, 16) / 10 ** 18;
      setBalance(balanceEth.toFixed(4));
    } catch (error) {
      console.error("Error fetching balance:", error);
    }
  };

  const switchToCustomChain = async () => {
    const chainId = '0x2af9'; // 11001
    const rpcUrl = 'https://rpc-testnet.cintara.io';
    
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId }],
      });
    } catch (switchError) {
      // This error code indicates that the chain has not been added to MetaMask.
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId,
                chainName: 'Cintara Testnet',
                rpcUrls: [rpcUrl],
                nativeCurrency: {
                  name: 'ETH',
                  symbol: 'ETH', 
                  decimals: 18,
                },
              },
            ],
          });
        } catch (addError) {
          console.error('Failed to add custom chain:', addError);
        }
      } else {
        console.error('Failed to switch to custom chain:', switchError);
      }
    }
  };

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("Please install MetaMask!");
        return;
      }

      // Request account access
      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      }).catch((err) => {
        // Handle specific MetaMask errors
        if (err.code === 4001) {
          // User rejected the request
          alert("Please connect to MetaMask.");
        } else if (err.code === -32002) {
          // Request already pending
          alert("Please check MetaMask - connection request is already pending.");
        } else {
          console.error("MetaMask error:", err);
          alert("Failed to connect to MetaMask. Please try again.");
        }
        throw err;
      });

      if (accounts && accounts.length > 0) {
        setWalletAddress(accounts[0]);
        setIsConnected(true);
        updateBalance(accounts[0]);
        await switchToCustomChain();
        toast.success("Wallet connected successfully!");
      }
    } catch (error) {
      console.error("Error connecting wallet:", error);
      toast.error("Failed to connect wallet");
    }
  };

  const disconnectWallet = () => {
    setIsConnected(false);
    setWalletAddress(null);
    setBalance(0);
  };

  React.useEffect(() => {
    checkIfWalletIsConnected();

    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
          setIsConnected(true);
          updateBalance(accounts[0]);
        } else {
          disconnectWallet();
        }
      });

      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }
  }, []);

  return (
    <WalletContext.Provider value={{ isConnected, walletAddress, balance, connectWallet, disconnectWallet }}>
      {children}
    </WalletContext.Provider>
  );
};
