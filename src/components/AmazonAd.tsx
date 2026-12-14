import React from 'react';
import './AmazonAd.css'; // Make sure to import the CSS

const AmazonAd = ({
    productUrl = 'https://amzn.to/4qxvvBB',
    title = 'Top Rated Developer Career Gear',
    price = 'Check Price',
    imageUrl = 'https://m.media-amazon.com/images/I/61+oA9N2eLL._AC_SL1500_.jpg' // Placeholder image of a tech item (e.g. keyboard/monitor)
}) => {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', margin: '2rem 0' }}>
            <div className="paapi5-pa-ad-unit">
                <div className="paapi5-pa-product-container">
                    <div className="paapi5-pa-product-image">
                        <div className="paapi5-pa-product-image-wrapper">
                            <div className="paapi5-pa-product-image-link">
                                <a href={productUrl} target="_blank" rel="noopener noreferrer" title={title}>
                                    <img
                                        className="paapi5-pa-product-image-source"
                                        src={imageUrl}
                                        alt={title}
                                        style={{ objectFit: 'contain' }}
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="paapi5-pa-product-details">
                        <div className="paapi5-pa-product-title">
                            <a href={productUrl} target="_blank" rel="noopener noreferrer" title={title}>
                                {title}
                            </a>
                        </div>
                        <div className="paapi5-pa-product-offer-price">
                            <span className="paapi5-pa-product-offer-price-value">{price}</span>
                        </div>
                        {price.includes('$') && (
                            <div className="paapi5-pa-product-prime-icon">
                                <span className="icon-prime-all"></span>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default AmazonAd;
