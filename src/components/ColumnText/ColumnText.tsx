import { ReactNode } from "react";
import Image from "next/image";
import { StaticImageData } from "next/image";

interface ColumnTextProps {
  value: ReactNode;
  className?: string;
  icon?: string | StaticImageData;
  isDateFormat?: boolean;
  isStatusText?: boolean;
  isLink?: boolean;
  showCopy?: boolean;
}

const ColumnText: React.FC<ColumnTextProps> = ({
  value,
  className,
  icon,
  isDateFormat,
  isStatusText,
  isLink,
  showCopy,
}) => {
  const formatDate = () => {
    if (!value) {
      return "-";
    }
    const date = new Date(value as string);
    const year = date.getFullYear();
    const month = date.toLocaleString("default", { month: "short" });
    const day = date.getDate().toString();
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");

    return `${month} ${day}, ${year} - ${hours}:${minutes}`;
  };

  const getStatusClass = () => {
    if (isStatusText && value) {
      const val = (value as string).toLowerCase();
      if (["active", "completed"].includes(val)) {
        return "text-success";
      } else if (val === "failed" || val === "inactive") {
        return "text-error";
      } else if (val === "rejected") {
        return "text-primaryOrange";
      } else if (val === "pending") {
        return "text-pending";
      }
    }
    return "";
  };

  const copyText = () => {
    if (value && typeof value === "string") {
      navigator.clipboard.writeText(value);
    }
  };

  return (
    <div
      className={`flex items-center justify-center gap-2.5 ${
        isStatusText ? getStatusClass() : ""
      }`}
    >
      <div
        className={`relative flex gap-2 text-base font-normal max-w-[100px] md:max-w-[350px] text-ellipsis overflow-hidden text-nowrap ${
          className ?? ""
        }`}
      >
        {icon && <Image width={20} height={20} alt="" src={icon} />}
        {value && showCopy && (
          <span className="cursor-pointer" onClick={copyText}>
            {/* <Image alt="" src={copyIcon} width={15} className="inline-block mr-1 active:scale-90" /> */}
          </span>
        )}
        {isDateFormat ? formatDate() : value ?? "-"}
      </div>
    </div>
  );
};

export default ColumnText;
