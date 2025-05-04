import React from "react";
import ProxyCard from "@/modules/Settings/ProxyCard";
import { getProducts } from "@/services/SSRApi";

export const metadata = {
  title: "Site Settings | Resi.gg Admin",
};

type Plan = {
  name: string;
  ppu: number;
  duration: string;
};

export type Product = {
  id: number;
  name: string;
  icon: string;
  plans: Plan[];
};

const productIcons: Record<number, string> = {
  1: "/icons/resi.svg",
  2: "/icons/sneaker.svg",
  3: "/icons/server.svg",
  4: "/icons/resi.svg",
  5: "/icons/lte-mobile.svg",
  7: "/icons/lte-mobile.svg",
  8: "/icons/server.svg",
  9: "/icons/resi.svg",
};

async function Settings() {
  const data = await getProducts();

  const products = data
    .filter((product: any) => product.id !== 6)
    .map((product: any) => {
      product.icon = productIcons[product.id];
      return product;
    });

  return (
    <div className="flex w-full px-2.5 md:px-5 flex-col gap-5 my-5">
      <div className="flex flex-col gap-5">
        {products.map((proxy: any, index: number) => (
          <ProxyCard key={index} proxy={proxy} />
        ))}
      </div>
    </div>
  );
}

export default Settings;
