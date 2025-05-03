interface PaginationButtonProps {
  pageNumber: number;
  currentPage: number;
  onClick: (pageNumber: number) => void;
  disabled?: boolean;
}

const PaginationButton: React.FC<PaginationButtonProps> = ({
  pageNumber,
  currentPage,
  onClick,
  disabled,
}) => {
  return (
    <button
      className={`px-3.5 py-2 h-full text-sm font-medium rounded-md ${
        currentPage === pageNumber ? "text-black bg-primary-400" : ""
      }`}
      onClick={() => onClick(pageNumber)}
      disabled={disabled}
    >
      {pageNumber}
    </button>
  );
};

export default PaginationButton;
