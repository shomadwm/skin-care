import React from 'react';
import './Modal.css'; 

const ProductModal = ({ products, onAdd, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>化粧品リスト</h2>
        <div className="product-list">
          {products.length > 0 ? (
            products.map((product, index) => (
              <div key={index} className="product-item">
                <img src={product.image} alt={product.name} />
                <div>
                  <h3>{product.name}</h3>
                  <p>価格: {product.price}円</p>
                  <p>評価: {'★'.repeat(product.rating)}</p>
                </div>
              </div>
            ))
          ) : (
            <p>まだ登録されていません。</p>
          )}
        </div>
        <div className="modal-buttons">
          <button onClick={onAdd}>追加</button>
          <button onClick={onClose}>閉じる</button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;