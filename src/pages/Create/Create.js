import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNFT } from '../../context/NFTContext';
import { useWallet } from '../../context/WalletContext';
import { Upload, Image as ImageIcon } from 'lucide-react';
import Button from '../../components/Button';
import styles from './Create.module.css';

const Create = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  
  // Error states
  const [nameError, setNameError] = useState('');
  const [priceError, setPriceError] = useState('');
  const [fileError, setFileError] = useState('');
  const [descriptionError, setDescriptionError] = useState('');
  
  const { addNFT } = useNFT();
  const { walletAddress } = useWallet();
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFileError('');
    
    if (selectedFile) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
      if (!validTypes.includes(selectedFile.type)) {
        setFileError('Only JPG and PNG files are allowed');
        setFile(null);
        setPreview(null);
        return;
      }
      
      // Validate file size (5MB = 5 * 1024 * 1024 bytes)
      const maxSize = 5 * 1024 * 1024;
      if (selectedFile.size > maxSize) {
        setFileError('File size must be less than 5MB');
        setFile(null);
        setPreview(null);
        return;
      }
      
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    setName(value);
    
    // Validate name - only letters and spaces
    if (value && !/^[a-zA-Z\s]+$/.test(value)) {
      setNameError('Name can only contain letters and spaces');
    } else if (value.length > 50) {
      setNameError('Name must be less than 50 characters');
    } else {
      setNameError('');
    }
  };

  const handlePriceChange = (e) => {
    const value = e.target.value;
    
    // Only allow numbers and decimal point
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setPrice(value);
      
      if (value && parseFloat(value) <= 0) {
        setPriceError('Price must be greater than 0');
      } else if (value && parseFloat(value) > 1000000) {
        setPriceError('Price is too high');
      } else {
        setPriceError('');
      }
    }
  };

  const handleDescriptionChange = (e) => {
    const value = e.target.value;
    setDescription(value);
    
    if (value.trim().length < 60) {
      setDescriptionError('Description must be at least 60 characters');
    } else if (value.length > 500) {
      setDescriptionError('Description must be less than 500 characters');
    } else {
      setDescriptionError('');
    }
  };

  const isFormValid = () => {
    return (
      name.trim() !== '' &&
      price !== '' &&
      file !== null &&
      description.trim().length >= 60 &&
      description.length <= 500 &&
      nameError === '' &&
      priceError === '' &&
      fileError === '' &&
      descriptionError === '' &&
      parseFloat(price) > 0
    );
  };

  const handleCreate = async () => {
    if (!isFormValid()) {
      alert("Please fill in all required fields correctly");
      return;
    }

    const newNFT = {
      title: name,
      price: parseFloat(price),
      image: preview,
      creator: walletAddress || "You",
      creatorImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=60",
      category: "Art",
      description: description || "No description provided",
    };

    try {
      await addNFT(newNFT);
      navigate('/marketplace');
    } catch (error) {
      alert("Failed to create NFT");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.innerContainer}>
        <h1 className={styles.title}>Create New Item</h1>
        <p className={styles.subtitle}>
          Upload your NFT artwork and set your price
        </p>

        <div className={styles.formGrid}>
          
          {/* Left Column: File Upload */}
          <div>
            <h3 className={styles.uploadSection}>Upload Image </h3>
            <div 
              className={styles.uploadBox}
              onClick={() => document.getElementById('file-upload').click()}
            >
              {preview ? (
                <img 
                  src={preview} 
                  alt="Preview" 
                  className={styles.previewImage}
                />
              ) : (
                <>
                  <ImageIcon size={48} className={styles.uploadIcon} />
                  <p className={styles.uploadText}>
                    JPG, PNG. Max 5MB.
                  </p>
                </>
              )}
              <input 
                type="file" 
                id="file-upload" 
                className={styles.fileInput}
                onChange={handleFileChange}
                accept="image/jpeg,image/jpg,image/png"
              />
            </div>
            {fileError && (
              <p className={styles.errorText}>{fileError}</p>
            )}
          </div>

          {/* Right Column: Form Details */}
          <form className={styles.formFields} onSubmit={(e) => e.preventDefault()}>
            
            <div>
              <label className={styles.fieldLabel}>
                Name  
              </label>
              <input 
                type="text" 
                placeholder="Item Name" 
                className={`glass ${styles.input} ${nameError ? styles.inputError : ''}`}
                value={name}
                onChange={handleNameChange}
              />
              {nameError && (
                <p className={styles.errorText}>{nameError}</p>
              )}
            </div>

            <div>
              <label className={styles.fieldLabel}>
                Price (ETH)
              </label>
              <input 
                type="text" 
                placeholder="0.00" 
                className={`glass ${styles.input} ${priceError ? styles.inputError : ''}`}
                value={price}
                onChange={handlePriceChange}
              />
              {priceError && (
                <p className={styles.errorText}>{priceError}</p>
              )}
            </div>

            <div>
              <label className={styles.fieldLabel}>
                Description 
              </label>
              <p className={styles.fieldDescription}>
                The description will be included on the item's detail page underneath its image.
              </p>
              <textarea 
                rows="4"
                placeholder="Provide a detailed description of your item (minimum 60 characters)." 
                className={`glass ${styles.textarea} ${descriptionError ? styles.inputError : ''}`}
                value={description}
                onChange={handleDescriptionChange}
              />
              <div className={styles.charCounter}>
                {descriptionError ? (
                  <p className={styles.errorText}>{descriptionError}</p>
                ) : (
                  <p className={styles.charCountText}>
                    {description.length}/500 characters
                  </p>
                )}
              </div>
            </div>

            <Button 
              variant="primary" 
              onClick={handleCreate} 
              type="button" 
              className={`${styles.submitButton} ${!isFormValid() ? styles.submitButtonDisabled : ''}`}
              disabled={!isFormValid()}
            >
              Create Item
            </Button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Create;

