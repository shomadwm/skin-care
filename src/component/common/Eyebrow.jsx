import React from 'react';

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

export default Eyebrow;