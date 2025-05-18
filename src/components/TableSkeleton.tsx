import React from "react";

type TableSkeletonProps = {
  columns?: number;
  rows?: number;
  className?: string;
};

const TableSkeleton: React.FC<TableSkeletonProps> = ({
  columns = 5,
  rows = 8,
  className = "",
}) => {
  return (
    <div
      className={`w-full border border-black-border rounded-md overflow-hidden ${className}`}
    >
      <div className="divide-y divide-black-border">
        <div
          className="grid"
          style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
        >
          {Array.from({ length: columns }).map((_, i) => (
            <div key={i} className="bg-black-2 h-10 animate-pulse" />
          ))}
        </div>

        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="grid"
            style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
          >
            {Array.from({ length: columns }).map((_, colIndex) => (
              <div
                key={colIndex}
                className="p-4 h-6 bg-gray-700/50 animate-pulse m-1 rounded"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TableSkeleton;
