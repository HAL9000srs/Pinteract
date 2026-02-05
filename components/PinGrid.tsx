import React, { useEffect, useState } from 'react';
import { PinData } from '../types';
import { Pin } from './Pin';

interface PinGridProps {
  pins: PinData[];
  onPinClick: (pin: PinData) => void;
}

export const PinGrid: React.FC<PinGridProps> = ({ pins, onPinClick }) => {
  const [columns, setColumns] = useState<PinData[][]>([]);

  // Simple column distribution logic to mimic masonry
  useEffect(() => {
    const calculateColumns = () => {
      const width = window.innerWidth;
      // Adjust column count relative to screen width
      let colCount = 2; // Mobile
      if (width >= 768) colCount = 3;
      if (width >= 1024) colCount = 4;
      if (width >= 1280) colCount = 5;

      const newColumns: PinData[][] = Array.from({ length: colCount }, () => []);

      pins.forEach((pin, index) => {
        newColumns[index % colCount].push(pin);
      });

      setColumns(newColumns);
    };

    calculateColumns();
    window.addEventListener('resize', calculateColumns);
    return () => window.removeEventListener('resize', calculateColumns);
  }, [pins]);

  return (
    <div className="flex gap-4 justify-center w-full pb-10">
      {columns.map((col, colIndex) => (
        <div key={colIndex} className="flex flex-col gap-4 w-full max-w-[300px]">
          {col.map((pin) => (
            <Pin key={pin.id} pin={pin} onClick={() => onPinClick(pin)} />
          ))}
        </div>
      ))}
    </div>
  );
};