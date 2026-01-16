import React, { useState } from 'react';
import NFTCard from '../../components/NFTCard';
import Button from '../../components/Button';
import { useNFT } from '../../context/NFTContext';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Marketplace.module.css';

const Marketplace = () => {
  const { nfts } = useNFT();
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  
  const categories = ['All', 'Art', 'Gaming', 'Abstract', 'Photography'];

  // Filter by category
  const categoryFiltered = filter === 'All' 
    ? nfts 
    : nfts.filter(nft => nft.category === filter);

  // Filter by search query
  const filteredNFTs = categoryFiltered.filter(nft => 
    nft.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    nft.creator.toLowerCase().includes(searchQuery.toLowerCase()) ||
    nft.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredNFTs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentNFTs = filteredNFTs.slice(startIndex, endIndex);

  // Reset to page 1 when filter or search changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filter, searchQuery]);

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Marketplace</h1>
        <p className={styles.subtitle}>Explore unique digital assets.</p>
      </div>

      {/* Search Bar */}
      <div className={styles.searchContainer}>
        <div className={styles.searchWrapper}>
          <Search size={20} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search NFTs by name, creator, or category..."
            className={`glass ${styles.searchInput}`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        {categories.map(cat => (
          <Button 
            key={cat} 
            variant={filter === cat ? 'primary' : 'secondary'}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Results count */}
      {searchQuery && (
        <p className={styles.resultsCount}>
          Found {filteredNFTs.length} result{filteredNFTs.length !== 1 ? 's' : ''} for "{searchQuery}"
        </p>
      )}

      {/* Grid */}
      <div className={styles.grid}>
        {currentNFTs.map(nft => (
          <NFTCard key={nft.id} nft={nft} />
        ))}
      </div>
      
      {filteredNFTs.length === 0 && (
        <div className={styles.emptyState}>
          {searchQuery 
            ? `No NFTs found matching "${searchQuery}"` 
            : 'No NFTs found in this category.'}
        </div>
      )}

      {/* Pagination */}
      {filteredNFTs.length > 0 && totalPages > 1 && (
        <div className={styles.pagination}>
          <Button
            variant="secondary"
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className={`${styles.paginationButton} ${currentPage === 1 ? styles.paginationButtonDisabled : ''}`}
          >
            <ChevronLeft size={20} />
            Previous
          </Button>

          <div className={styles.pageNumbers}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`glass ${styles.pageButton} ${currentPage === page ? styles.pageButtonActive : ''}`}
              >
                {page}
              </button>
            ))}
          </div>

          <Button
            variant="secondary"
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className={`${styles.paginationButton} ${currentPage === totalPages ? styles.paginationButtonDisabled : ''}`}
          >
            Next
            <ChevronRight size={20} />
          </Button>
        </div>
      )}

     
    </div>
  );
};

export default Marketplace;

