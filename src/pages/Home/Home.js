import React from 'react';
import Hero from '../../components/Hero';
import NFTCard from '../../components/NFTCard';
import { useNFT } from '../../context/NFTContext';
import '../../index.css';

const Home = () => {
  const { nfts } = useNFT();
  const trendingNFTs = nfts.slice(0, 3);

  return (
    <div>
      <Hero />
      
      <section className="container" style={{ padding: '4rem 20px' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', fontWeight: '700' }}>Trending Drops</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {trendingNFTs.map(nft => (
            <NFTCard key={nft.id} nft={nft} />
          ))}
        </div>
      </section>

      <section className="container" style={{ padding: '4rem 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: '700' }}>Create and Sell Your NFTs</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>
          Join the leading marketplace for digital collectibles.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          {['Setup Wallet', 'Create Collection', 'Add Your NFTs', 'List for Sale'].map((step, index) => (
            <div key={index} className="glass" style={{ padding: '2rem', width: '250px' }}>
              <div style={{ 
                width: '50px', 
                height: '50px', 
                background: 'var(--primary)', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                margin: '0 auto 1rem auto',
                fontSize: '1.5rem',
                fontWeight: 'bold'
              }}>
                {index + 1}
              </div>
              <h3 style={{ marginBottom: '0.5rem' }}>{step}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Detailed description of the step goes here.
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
