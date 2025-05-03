const DataCardChart = ({ ValueColor, value }) => {
  return (
    <div className="flex gap-2 items-center">
      <div
        className={`w-3.5 h-3.5 rounded-full ${
          ValueColor === "black"
            ? "bg-green-400"
            : "bg-black"
        } `}
      />
      <p className="text-sm">{value}</p>
    </div>
  );
};

export default DataCardChart;
