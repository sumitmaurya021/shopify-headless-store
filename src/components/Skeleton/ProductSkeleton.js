import React from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import '../../assets/css/ProductCard.css';
import './ProductSkeleton.css';

function ProductSkeleton() {
  return (
    <SkeletonTheme baseColor="#f1f5f9" highlightColor="#ffffff">
      <div className="product-card product-skeleton">
        <div className="product-card__image-wrapper">
          <Skeleton containerClassName="product-skeleton__image" style={{ height: '100%', width: '100%', position: 'absolute', top: 0, left: 0 }} />
        </div>
        <div className="product-card__info">
          <h3 className="product-card__title" style={{ marginBottom: '12px' }}>
            <Skeleton count={2} />
          </h3>
          <p className="product-card__price" style={{ marginTop: 'auto' }}>
            <Skeleton width={80} />
          </p>
        </div>
        <div className="product-card__actions">
          <Skeleton height={45} borderRadius={10} />
        </div>
      </div>
    </SkeletonTheme>
  );
}

export default ProductSkeleton;
