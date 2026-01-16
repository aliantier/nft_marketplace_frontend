import React, { createContext, useState, useContext, useEffect } from 'react';
import { fetchNFTs, createNFT, deleteNFT as apiDeleteNFT, updateNFT as apiUpdateNFT } from '../services/api';
import { mockNFTs } from '../data/mockData';

const NFTContext = createContext();

export const useNFT = () => useContext(NFTContext);

export const NFTProvider = ({ children }) => {
  const [nfts, setNfts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadNFTs = async () => {
    try {
      setLoading(true);
      const data = await fetchNFTs();
      // Combine mock NFTs with API NFTs, marking mock NFTs as non-editable
      const mockNFTsWithFlag = mockNFTs.map(nft => ({ ...nft, isMock: true }));
      const apiNFTsWithFlag = data.map(nft => ({ ...nft, isMock: false }));
      setNfts([...apiNFTsWithFlag, ...mockNFTsWithFlag]);
    } catch (err) {
      setError(err.message);
      // If API fails, at least show mock data
      const mockNFTsWithFlag = mockNFTs.map(nft => ({ ...nft, isMock: true }));
      setNfts(mockNFTsWithFlag);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNFTs();
  }, []);

  const addNFT = async (newNFT) => {
    try {
      const createdNFT = await createNFT(newNFT);
      setNfts((prevNFTs) => [{ ...createdNFT, isMock: false }, ...prevNFTs]);
      return createdNFT;
    } catch (err) {
      console.error("Failed to create NFT:", err);
      throw err;
    }
  };

  const removeNFT = async (id) => {
    try {
      await apiDeleteNFT(id);
      setNfts((prevNFTs) => prevNFTs.filter(nft => nft.id !== id));
    } catch (err) {
      console.error("Failed to delete NFT:", err);
      throw err;
    }
  };

  const editNFT = async (id, updatedData) => {
    try {
      const updatedNFT = await apiUpdateNFT(id, updatedData);
      setNfts((prevNFTs) => prevNFTs.map(nft => nft.id === id ? { ...updatedNFT, isMock: false } : nft));
      return updatedNFT;
    } catch (err) {
      console.error("Failed to update NFT:", err);
      throw err;
    }
  };

  return (
    <NFTContext.Provider value={{ nfts, loading, error, addNFT, removeNFT, editNFT }}>
      {children}
    </NFTContext.Provider>
  );
};
