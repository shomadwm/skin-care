import React from 'react';
import './App.css';

// 眉毛コンポーネント
const Eyebrow = ({ isLeft, onClick }) => {
  const d = isLeft ? 'M 60 70 Q 70 60 80 70' : 'M 120 70 Q 130 60 140 70';
  return (
    <path
      d={d}
      className={`face-part eyebrow ${isLeft ? 'left-eyebrow' : 'right-eyebrow'}`}
      onClick={() => onClick('眉毛')}
    />
  );
};

// 目コンポーネント
const Eye = ({ isLeft, onClick }) => {
  const cx = isLeft ? 70 : 130;
  return (
    <circle
      cx={cx}
      cy="90"
      r="15"
      className={`face-part eye ${isLeft ? 'left-eye' : 'right-eye'}`}
      onClick={() => onClick('目')}
    />
  );
};

// 新規追加用のモーダルコンポーネント
const AddProductModal = ({ onAdd, onClose }) => {
  const [name, setName] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [imageFile, setImageFile] = React.useState(null);
  const [rating, setRating] = React.useState(0);
  const [hoverRating, setHoverRating] = React.useState(0);
  const [opinion, setOpinion] = React.useState('');

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!imageFile) {
      alert("画像を選択してください。");
      return;
    }
    const imageUrl = URL.createObjectURL(imageFile);
    onAdd({ name, price, image: imageUrl, rating });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>新しい化粧品を追加</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>化粧品名:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>価格:</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>画像の挿入:</label>
            <input type="file" accept="image/*" onChange={handleFileChange} required />
          </div>
          <div className="form-group">
            <label>評価:</label>
            <div className="rating-stars">
              {[...Array(5)].map((star, index) => {
                const starValue = index + 1;
                return (
                  <span
                    key={index}
                    className={starValue <= (hoverRating || rating) ? "star-filled" : "star-empty"}
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    ★
                  </span>
                );
              })}
            </div>
          </div>
          <div className="form-group">
            <label>備考:</label>
            <input type = "text" value={opinion} onChange={(e) => setOpinion(e.target.value)} />
          </div>
          <div className="modal-buttons">
            <button type="submit">追加</button>
            <button type="button" onClick={onClose}>キャンセル</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// 既存の化粧品を編集するためのモーダルコンポーネント
const EditProductModal = ({ product, onSave, onCancel }) => {
  const [name, setName] = React.useState(product.name);
  const [price, setPrice] = React.useState(product.price);
  const [rating, setRating] = React.useState(product.rating);
  const [hoverRating, setHoverRating] = React.useState(0);
  const [opinion, setOpinion] = React.useState(product.opinion);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...product, name, price, rating });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>化粧品を編集</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>化粧品名:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>価格:</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>評価:</label>
            <div className="rating-stars">
              {[...Array(5)].map((star, index) => {
                const starValue = index + 1;
                return (
                  <span
                    key={index}
                    className={starValue <= (hoverRating || rating) ? "star-filled" : "star-empty"}
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    ★
                  </span>
                );
              })}
            </div>
          </div>
          <div className="form-group">
            <label>備考:</label>
            <input type = "text" value={opinion} onChange={(e) => setOpinion(e.target.value)} />
          </div>
          <div className="modal-buttons">
            <button type="submit">保存</button>
            <button type="button" onClick={onCancel}>キャンセル</button>
          </div>
        </form>
      </div>
    </div>
  );
};


function App() {
  const [selectedPart, setSelectedPart] = React.useState(null);
  const [isAddingProduct, setIsAddingProduct] = React.useState(false);
  const [isEditingProduct, setIsEditingProduct] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState(null);
  const [products, setProducts] = React.useState({});

  const handlePartClick = (partName) => {
    setSelectedPart(partName);
  };

  const closeModal = () => {
    setSelectedPart(null);
  };

  const openAddModal = () => {
    setIsAddingProduct(true);
  };

  const closeAddModal = () => {
    setIsAddingProduct(false);
  };

  const handleAddProduct = (productInfo) => {
    setProducts((prevProducts) => ({
      ...prevProducts,
      [selectedPart]: [...(prevProducts[selectedPart] || []), { ...productInfo, id: Date.now() }],
    }));
    closeAddModal();
  };

  // 編集開始
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setIsEditingProduct(true);
  };

  // 編集内容を保存
  const handleSaveEdit = (updatedProduct) => {
    setProducts((prevProducts) => ({
      ...prevProducts,
      [selectedPart]: prevProducts[selectedPart].map((p) =>
        p.id === updatedProduct.id ? updatedProduct : p
      ),
    }));
    setIsEditingProduct(false);
    setEditingProduct(null);
  };

  // 編集をキャンセル
  const handleCancelEdit = () => {
    setIsEditingProduct(false);
    setEditingProduct(null);
  };

  return (
    <div className="App">
      <h1>化粧品管理アプリ</h1>
      <p>顔のパーツをクリックして管理を始めましょう</p>

      <div className="face-container">
        <svg
          className="face-svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 200 200"
        >
          <circle
            cx="100" cy="100" r="90" className="face-outline"
            onClick={() => handlePartClick('顔の輪郭')}
          />
          <Eyebrow isLeft={true} onClick={handlePartClick} />
          <Eyebrow isLeft={false} onClick={handlePartClick} />
          <Eye isLeft={true} onClick={handlePartClick} />
          <Eye isLeft={false} onClick={handlePartClick} />
          <path
            d="M 100 95 L 90 130 L 110 130 Z" className="face-part nose"
            onClick={() => handlePartClick('鼻')}
          />
          <path
            d="M 80 150 Q 100 160 120 150" className="face-part mouth"
            onClick={() => handlePartClick('口')}
          />
          <path
            d="M 10 5 C 30 35 30 80 60 50 C 90 70 110 70 140 50 C 170 80 170 35 190 5 Z" className="face-part hair"
            onClick={() => handlePartClick('髪の毛')}
          />
        </svg>
      </div>

      {/* 化粧品リストモーダル */}
      {selectedPart && !isAddingProduct && !isEditingProduct && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{selectedPart}の化粧品</h2>
            <div className="product-list">
              {products[selectedPart] && products[selectedPart].length > 0 ? (
                products[selectedPart].map((product, index) => (
                  <div key={product.id} className="product-item">
                    <img src={product.image} alt={product.name} />
                    <div>
                      <h3>{product.name}</h3>
                      <p>価格: {product.price}円</p>
                      <p>評価: {'★'.repeat(product.rating)}</p>
                    </div>
                    <button className="edit-button" onClick={() => handleEditProduct(product)}>編集</button>
                  </div>
                ))
              ) : (
                <p>まだ登録されていません。</p>
              )}
            </div>
            <div className="modal-buttons">
              <button onClick={openAddModal}>追加</button>
              <button onClick={closeModal}>閉じる</button>
            </div>
          </div>
        </div>
      )}

      {/* 新規追加モーダル */}
      {isAddingProduct && (
        <AddProductModal
          onAdd={handleAddProduct}
          onClose={closeAddModal}
        />
      )}

      {/* 編集モーダル */}
      {isEditingProduct && (
        <EditProductModal
          product={editingProduct}
          onSave={handleSaveEdit}
          onCancel={handleCancelEdit}
        />
      )}
    </div>
  );
}

export default App;