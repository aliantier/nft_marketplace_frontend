import React from 'react';
import { Twitter, Instagram, Github, Linkedin } from 'lucide-react';
import '../index.css';

const Footer = () => {
  return (
    <footer style={{
      borderTop: '1px solid var(--glass-border)',
      padding: '4rem 2rem',
      marginTop: 'auto',
      background: 'var(--bg-card)'
    }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
        
        {/* Brand */}
        <div>
          <h2 style={{ 
            background: 'linear-gradient(to right, var(--primary), var(--secondary))', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            marginBottom: '1rem'
          }}>
            NFTMarket
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            The world's first and largest digital marketplace for crypto collectibles and non-fungible tokens (NFTs).
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Marketplace</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <li><a href="#" className="hover-link">All NFTs</a></li>
            <li><a href="#" className="hover-link">New</a></li>
            <li><a href="#" className="hover-link">Art</a></li>
            <li><a href="#" className="hover-link">Music</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Resources</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <li><a href="#" className="hover-link">Help Center</a></li>
            <li><a href="#" className="hover-link">Partners</a></li>
            <li><a href="#" className="hover-link">Blog</a></li>
            <li><a href="#" className="hover-link">Newsletter</a></li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Join the Community</h3>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#" style={{ color: 'var(--text-secondary)' }}><Twitter /></a>
            <a href="#" style={{ color: 'var(--text-secondary)' }}><Instagram /></a>
            <a href="#" style={{ color: 'var(--text-secondary)' }}><Github /></a>
            <a href="#" style={{ color: 'var(--text-secondary)' }}><Linkedin /></a>
          </div>
        </div>
      </div>
      
      <div className="container" style={{ 
        marginTop: '3rem', 
        paddingTop: '2rem', 
        borderTop: '1px solid var(--glass-border)',
        textAlign: 'center',
        color: 'var(--text-secondary)',
        fontSize: '0.9rem'
      }}>
        &copy; {new Date().getFullYear()} NFTMarket. All rights reserved.
      </div>

      <style>{`
        .hover-link:hover {
          color: var(--primary);
          transition: color 0.3s ease;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
