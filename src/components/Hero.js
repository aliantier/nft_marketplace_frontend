import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from './Button';
import '../index.css';

const Hero = () => {
  return (
    <section style={{ 
      minHeight: '90vh', 
      display: 'flex', 
      alignItems: 'center', 
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '80px'
    }}>
      {/* Background Glow */}
      <div style={{
        position: 'absolute',
        top: '-20%',
        left: '-10%',
        width: '50%',
        height: '50%',
        background: 'radial-gradient(circle, rgba(127,90,240,0.3) 0%, rgba(0,0,0,0) 70%)',
        filter: 'blur(100px)',
        zIndex: -1
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-20%',
        right: '-10%',
        width: '50%',
        height: '50%',
        background: 'radial-gradient(circle, rgba(44,182,125,0.2) 0%, rgba(0,0,0,0) 70%)',
        filter: 'blur(100px)',
        zIndex: -1
      }} />

      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 style={{ fontSize: '4rem', lineHeight: '1.1', marginBottom: '1.5rem', fontWeight: '800' }}>
            Discover, Collect, and Sell <br />
            <span style={{ 
              background: 'linear-gradient(to right, var(--primary), var(--secondary))', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent' 
            }}>Extraordinary NFTs</span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '500px' }}>
            The world's first and largest digital marketplace for crypto collectibles and non-fungible tokens (NFTs).
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/marketplace">
              <Button variant="primary" style={{ padding: '12px 32px', fontSize: '1.1rem' }}>Explore</Button>
            </Link>
            <Link to="/create">
              <Button variant="secondary" style={{ padding: '12px 32px', fontSize: '1.1rem' }}>Create</Button>
            </Link>
          </div>
        </motion.div>

        {/* Image/3D Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ position: 'relative' }}
        >
          <div className="glass" style={{ padding: '20px', transform: 'rotate(-5deg)', zIndex: 1 }}>
            <img 
              src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&auto=format&fit=crop&q=60" 
              alt="Hero NFT" 
              style={{ width: '100%', borderRadius: '12px' }} 
            />
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Current Bid</p>
                <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>2.50 ETH</p>
              </div>
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Ending in</p>
                <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>12h 43m</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      <style>{`
        @media (max-width: 968px) {
          .container { grid-template-columns: 1fr !important; text-align: center; }
          h1 { fontSize: 3rem !important; }
          p { margin: 0 auto 2.5rem auto !important; }
          div { justify-content: center; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
