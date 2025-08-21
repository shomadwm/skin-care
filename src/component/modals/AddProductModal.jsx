import React from 'react';
import './Modal.css'; 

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
    // 備考(opinion)を追加
    onAdd({ name, price, image: imageUrl, rating, opinion });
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
            {/* 必須項目ではないのでrequiredを削除 */}
            <input type="text" value={opinion} onChange={(e) => setOpinion(e.target.value)} />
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

export default AddProductModal;