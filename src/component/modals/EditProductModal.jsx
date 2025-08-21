import React from 'react';
import './Modal.css'; // 共通のモーダルスタイルを読み込む

const EditProductModal = ({ product, onSave, onCancel }) => {
  // 編集対象の商品の情報を初期値として設定
  const [name, setName] = React.useState(product.name);
  const [price, setPrice] = React.useState(product.price);
  const [rating, setRating] = React.useState(product.rating);
  const [hoverRating, setHoverRating] = React.useState(0);
  const [opinion, setOpinion] = React.useState(product.opinion || ''); // 備考を追加

  const handleSubmit = (e) => {
    e.preventDefault();
    // 更新されたデータをonSave関数に渡す
    onSave({ ...product, name, price, rating, opinion });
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
            <input type="text" value={opinion} onChange={(e) => setOpinion(e.target.value)} />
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

export default EditProductModal;