const API_URL = 'https://nft-marketplace-backend-roij.onrender.com/api/nfts';

export const fetchNFTs = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch NFTs');
  }
  return response.json();
};

export const createNFT = async (nftData) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(nftData),
  });
  if (!response.ok) {
    throw new Error('Failed to create NFT');
  }
  return response.json();
};

export const updateNFT = async (id, nftData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(nftData),
  });
  if (!response.ok) {
    throw new Error('Failed to update NFT');
  }
  return response.json();
};

export const deleteNFT = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete NFT');
  }
  return response.json();
};
