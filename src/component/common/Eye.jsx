import React from 'react';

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

export default Eye;