import React from 'react';
import './App.css';

import Face from './component/Face.jsx';

// モーダルコンポーネント
import ProductModal from './component/modals/ProductModal.jsx';
import AddProductModal from './component/modals/AddProductModal.jsx';
import EditProductModal from './component/modals/EditProductModal.jsx';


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

      {/* 修正: Faceコンポーネントを呼び出す */}
      <Face onPartClick={handlePartClick} />

      {/* 化粧品リストモーダル */}
      {selectedPart && !isAddingProduct && !isEditingProduct && (
        <ProductModal
          selectedPart={selectedPart}
          products={products[selectedPart] || []}
          onAdd={openAddModal}
          onEdit={handleEditProduct}
          onClose={closeModal}
        />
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