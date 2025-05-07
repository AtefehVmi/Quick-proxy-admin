import React from "react";

const colors: { [key: string]: string } = {
  "Residential Proxies": "#003367",
  "Residential Proxies (Legacy)": "#003367",
  "Static Residential": "#0274E7",
  "Static Datacenter": "#2FB4FF",
  "LTE Mobile": "#75CDFF",
  "Rotating Datacenter": "#AFE2FF",
  "Rotating Mobile": "#AFE2FF",
};

interface ProfitData {
  name: string;
  sales: number;
  profit: number;
}

interface ProfitsProps {
  profits?: ProfitData[];
}

const Profits: React.FC<ProfitsProps> = ({ profits }) => {
  // Always fallback to an empty array
  const safeProfits = Array.isArray(profits) ? profits : [];

  const totals = safeProfits.reduce(
    (acc, curr) => {
      acc.sales = acc.sales + curr.sales;
      acc.profit = acc.profit + curr.profit;
      return acc;
    },
    { sales: 0, profit: 0 }
  );

  // Clone and sort (avoid mutating original profits)
  const orderedProfits = [...safeProfits].sort((a, b) => b.sales - a.sales);

  const calcPercent = (first: number, second: number): string => {
    return `${((first * 100) / second).toFixed(2)}%`;
  };

  return (
    <div className="w-full h-full bg-black-2 grow">
      <div className="border-b border-black-border flex items-center justify-between py-6 px-4">
        <h2 className="text-grey-600 font-medium">Profit Breakdown</h2>
      </div>
      <div className="p-5">
        <div className="flex w-full gap-0.5">
          {orderedProfits.map((product) => (
            <div
              key={product.name}
              className="h-6 first-of-type:rounded-sm last-of-type:rounded-sm"
              style={{
                width: `${(product.sales * 100) / (totals.sales || 1)}%`,
                backgroundColor: colors[product.name],
              }}
            ></div>
          ))}
        </div>
        <div className="flex justify-between pt-5 gap-3.5 text-sm 2xl:text-base">
          <div className="2xl:basis-1/2 *:flex *:justify-between *:border-b *:border-black-border *:py-4 grow">
            <div className="grow">
              <p className="text-grey-600">Total Sales</p>
              <p className="font-medium">${totals.sales.toLocaleString()}</p>
            </div>
            {orderedProfits.map((product) => (
              <div className="grow" key={product.name}>
                <div className="flex items-center gap-1">
                  <div
                    className="hidden md:block w-2.5 h-2.5"
                    style={{ backgroundColor: colors[product.name] }}
                  ></div>
                  <p className="text-grey-600">{product.name}</p>
                </div>
                <p className="font-medium">${product.sales.toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="border-r border-black-border"></div>
          <div className="2xl:basis-1/2 *:flex *:justify-between *:border-b *:border-black-border *:py-4 grow">
            <div className="grow">
              <p className="text-grey-600">Total Profit</p>
              <p className="font-medium">
                ${totals.profit.toLocaleString()}
                <span className="text-xs 2xl:text-sm font-normal ml-1">
                  ({calcPercent(totals.profit, totals.sales || 1)})
                </span>
              </p>
            </div>
            {orderedProfits.map((product) => (
              <div className="grow" key={product.name}>
                <div className="flex items-center gap-1">
                  <div
                    className="hidden md:block w-2.5 h-2.5"
                    style={{ backgroundColor: colors[product.name] }}
                  ></div>
                  <p className="text-grey-600">{product.name}</p>
                </div>
                <p className="font-medium">
                  ${product.profit?.toLocaleString() ?? "-"}
                  <span className="text-xs 2xl:text-sm font-normal ml-1">
                    ({calcPercent(product.profit, product.sales || 1)})
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profits;
