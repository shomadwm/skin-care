import React from 'react';
import './Face.css';

// 眉毛と目のコンポーネントをインポート
import Eyebrow from './common/Eyebrow.jsx';
import Eye from './common/Eye.jsx';

// FaceコンポーネントはonPartClickというpropsを受け取る
const Face = ({ onPartClick }) => {
  return (
    <div className="face-container">
      <svg
        className="face-svg"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 200"
      >
        {/* 顔の輪郭 */}
        <circle 
          cx="100" cy="100" r="90" 
          className="face-outline" 
          onClick={() => onPartClick('顔の輪郭')} 
        />
        
        {/* 左右の眉毛 */}
        <Eyebrow isLeft={true} onClick={onPartClick} />
        <Eyebrow isLeft={false} onClick={onPartClick} />

        {/* 左右の目 */}
        <Eye isLeft={true} onClick={onPartClick} />
        <Eye isLeft={false} onClick={onPartClick} />

        {/* 鼻 */}
        <path
          d="M 100 95 L 90 130 L 110 130 Z" 
          className="face-part nose"
          onClick={() => onPartClick('鼻')}
        />
        {/* 口 */}
        <path
          d="M 80 150 Q 100 160 120 150" 
          className="face-part mouth"
          onClick={() => onPartClick('口')}
        />
        {/* 髪の毛 */}
        <path
          d="M 10 5 C 30 35 30 80 60 50 C 90 70 110 70 140 50 C 170 80 170 35 190 5 Z" 
          className="face-part hair"
          onClick={() => onPartClick('髪の毛')}
        />
      </svg>
    </div>
  );
};

export default Face;