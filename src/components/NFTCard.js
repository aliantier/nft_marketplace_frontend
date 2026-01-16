import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import Button from './Button';
import { Link } from 'react-router-dom';
import '../index.css';

const NFTCard = ({ nft }) => {
  const { id, title, price, image, creator, creatorImage } = nft;

  return (
    <Link to={`/nft/${id}`}>
      <motion.div
        className="glass"
        whileHover={{ y: -10 }}
        style={{
          padding: '1rem',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          position: 'relative',
          color: 'var(--text-main)'
        }}
      >
        {/* Image Container */}
      <div style={{ 
        borderRadius: '12px', 
        overflow: 'hidden', 
        aspectRatio: '1/1',
        position: 'relative'
      }}>
        <img 
          src={image} 
          alt={title} 
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }} 
          className="nft-image"
        />
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'rgba(0,0,0,0.5)',
          padding: '5px',
          borderRadius: '50%',
          cursor: 'pointer'
        }}>
        </div>
      </div>

      {/* Details */}
      <div>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{title}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <img 
            src={creatorImage || 'https://via.placeholder.com/30'} 
            alt={creator} 
            style={{ width: '24px', height: '24px', borderRadius: '50%' }}
          />
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{creator}</span>
        </div>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          background: 'rgba(0,0,0,0.2)',
          padding: '0.8rem',
          borderRadius: '8px'
        }}>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Price</p>
            <p style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{price} ETH</p>
          </div>
          <Button variant="primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Buy</Button>
        </div>
      </div>
      </motion.div>
    </Link>
  );
};

export default NFTCard;
