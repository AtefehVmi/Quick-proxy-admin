import CheckIcon from "public/img/common/check.svg";
import CloseIcon from "public/img/common/close.svg";

interface BooleanCellProps {
  isAdmin: boolean;
  className?: string;
}

const BooleanCell: React.FC<BooleanCellProps> = ({ isAdmin, className }) => {
  return (
    <div className={`flex items-center justify-center gap-2.5`}>
      <p className={`relative text-15 font-medium ${className ?? ""}`}>
        {isAdmin ? <CheckIcon /> : <CloseIcon />}
      </p>
    </div>
  );
};

export default BooleanCell;
