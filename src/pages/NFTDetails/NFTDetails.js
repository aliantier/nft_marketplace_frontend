import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Trash2, Edit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/Button';
import { useNFT } from '../../context/NFTContext';
import { useWallet } from '../../context/WalletContext';
import styles from './NFTDetails.module.css';

const NFTDetails = () => {
  const { id } = useParams();
  const { nfts, removeNFT, editNFT, placeBid } = useNFT();
  const navigate = useNavigate();
  const nft = nfts.find(n => n.id === parseInt(id));
  const { isConnected, connectWallet, walletAddress } = useWallet();
  const [showModal, setShowModal] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);
  const [isBuying, setIsBuying] = useState(false);
  const [bidAmount, setBidAmount] = useState('');
  
  // Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editDescription, setEditDescription] = useState('');

  useEffect(() => {
    if (nft) {
      setEditTitle(nft.title);
      setEditPrice(nft.price);
      setEditDescription(nft.description || '');
    }
  }, [nft]);

  

  if (!nft) {
    return <div className={styles.container}>NFT not found</div>;
  }

  const handleBuy = async () => {
    if (!isConnected) {
      toast("Please connect your wallet first", { icon: '🔌' });
      // await connectWallet();
      return;
    }

    if (window.confirm(`Buy this NFT for ${nft.price} ETH? This will initiate a MetaMask transaction.`)) {
      setIsBuying(true);
      try {
        // 1. Send Transaction via MetaMask
        // Determine 'to' address: use creator if it's a valid address, otherwise send to the specific test address
        const toAddress = (nft.creator && nft.creator.startsWith('0x') && nft.creator.length === 42) 
          ? nft.creator 
          : '0xdaD53d6630dbB0C29fF8830EbAb792201CfB1d72';

        const transactionParameters = {
          to: toAddress,
          from: walletAddress,
          value: (parseFloat(nft.price) * 1e18).toString(16), // Convert ETH to Wei (hex)
        };

        await window.ethereum.request({
          method: 'eth_sendTransaction',
          params: [transactionParameters],
        });       
        setShowModal(true);
      } catch (error) {
        console.error("Transaction failed:", error);
      } finally {
        setIsBuying(false);
      }
    }
  };

  const handlePlaceBid = async () => {
    if (!isConnected) {
      toast("Please connect your wallet first", { icon: '🔌' });
      return;
    }
    setShowBidModal(true);
  };

  const submitBid = async () => {
    if (!bidAmount || parseFloat(bidAmount) <= (nft.currentBid || 0)) {
      alert("Bid must be higher than current bid");
      return;
    }

    try {
      await placeBid(nft.id, parseFloat(bidAmount), walletAddress || "You");
      setShowBidModal(false);
      setBidAmount('');
      alert("Bid placed successfully!");
    } catch (error) {
      alert("Failed to place bid: " + error.message);
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this NFT?")) {
      try {
        await removeNFT(nft.id);
        navigate('/marketplace');
      } catch (error) {
        alert("Failed to delete NFT");
      }
    }
  };

  const handleUpdate = async () => {
    try {
      await editNFT(nft.id, {
        title: editTitle,
        price: parseFloat(editPrice),
        description: editDescription
      });
      setIsEditing(false);
    } catch (error) {
      toast("Failed to update NFT");
    }
  };

  return (
    <div className={styles.container}>
      <Link to="/marketplace" className={styles.backLink}>
        <ArrowLeft size={20} /> Back to Marketplace
      </Link>

      <div className={styles.detailsGrid}>
        {/* Image */}
        <div className={`glass ${styles.imageContainer}`}>
          <img 
            src={nft.image} 
            alt={nft.title} 
            className={styles.nftImage}
          />
        </div>

        {/* Details */}
        <div>
          <div className={styles.header}>
            <div className={styles.headerContent}>
              {isEditing ? (
                <input 
                  type="text" 
                  value={editTitle} 
                  onChange={(e) => setEditTitle(e.target.value)}
                  className={`glass ${styles.titleInput}`}
                />
              ) : (
                <h1 className={styles.title}>{nft.title}</h1>
              )}
              <p className={styles.category}>{nft.category}</p>
            </div>
          
          </div>

          <div className={styles.creatorSection}>
            <img 
              src={nft.creatorImage} 
              alt={nft.creator} 
              className={styles.creatorImage}
            />
            <div>
              <p className={styles.creatorLabel}>Created by</p>
              <p className={styles.creatorName}>{nft.creator}</p>
            </div>
            <div style={{ marginLeft: 'auto' }}>
               <p className={styles.creatorLabel}>Owner</p>
               <p className={styles.creatorName}>{nft.owner || 'You'}</p>
            </div>
          </div>

          {/* Edit/Delete Actions - Only for user-created NFTs */}
          {!nft.isMock && (
            <div className={styles.actionButtons}>
               {!isEditing ? (
                 <>
                   <Button variant="secondary" onClick={() => setIsEditing(true)} className={styles.editButton}>
                     <Edit size={16} /> Edit
                   </Button>
                   <Button variant="secondary" onClick={handleDelete} className={styles.deleteButton}>
                     <Trash2 size={16} /> Delete
                   </Button>
                 </>
               ) : (
                 <>
                   <Button variant="primary" onClick={handleUpdate}>Save</Button>
                   <Button variant="secondary" onClick={() => setIsEditing(false)}>Cancel</Button>
                 </>
               )}
            </div>
          )}

          <div className={`glass ${styles.priceCard}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <p className={styles.priceLabel}>Current Price</p>
                {isEditing ? (
                   <input 
                      type="number" 
                      value={editPrice} 
                      onChange={(e) => setEditPrice(e.target.value)}
                      className={`glass ${styles.priceInput}`}
                    />
                ) : (
                  <h2 className={styles.price}>{nft.price} ETH</h2>
                )}
              </div>
              {nft.currentBid > 0 && (
                <div>
                  <p className={styles.priceLabel}>Current Bid</p>
                  <h2 className={styles.price}>{nft.currentBid} ETH</h2>
                </div>
              )}
            </div>
            
            {!isEditing && (
              <div className={styles.buyButtons}>
                <Button 
                  variant="primary" 
                  className={styles.buyButton}
                  onClick={handleBuy}
                >
                  {isBuying ? 'Processing...' : 'Buy Now'}
                </Button>
                <Button 
                  variant="secondary" 
                  className={styles.buyButton}
                  onClick={handlePlaceBid}
                >
                  Place Bid
                </Button>
              </div>
            )}
          </div>

          <div className={styles.descriptionSection}>
            <h3>Description</h3>
            {isEditing ? (
              <textarea 
                value={editDescription} 
                onChange={(e) => setEditDescription(e.target.value)}
                className={`glass ${styles.descriptionTextarea}`}
                rows="5"
              />
            ) : (
              <p className={styles.descriptionText}>
                {nft.description || `This is a unique digital asset from the ${nft.category} collection. Created by ${nft.creator}, this piece represents the future of digital ownership. Secured on the Ethereum blockchain.`}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showModal && (
          <div className={styles.modalOverlay}>
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className={`glass ${styles.modalContent}`}
            >
              <CheckCircle size={64} color="var(--secondary)" className={styles.modalIcon} />
              <h2 className={styles.modalTitle}>Purchase Successful!</h2>
              <p className={styles.modalText}>
                You have successfully purchased <strong>{nft.title}</strong> for {nft.price} ETH.
              </p>
              <Button variant="primary" onClick={() => setShowModal(false)} className={styles.modalButton}>
                Close
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bid Modal */}
      <AnimatePresence>
        {showBidModal && (
          <div className={styles.modalOverlay}>
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className={`glass ${styles.modalContent}`}
            >
              <h2 className={styles.modalTitle}>Place a Bid</h2>
              <p className={styles.modalText}>
                You are about to place a bid for <strong>{nft.title}</strong>.
              </p>
              <input 
                type="number" 
                placeholder={`Min bid: ${(nft.currentBid || 0) + 0.01} ETH`}
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
                className={styles.bidInput}
              />
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Button variant="primary" onClick={submitBid} className={styles.modalButton}>
                  Place Bid
                </Button>
                <Button variant="secondary" onClick={() => setShowBidModal(false)} className={styles.modalButton}>
                  Cancel
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NFTDetails;

