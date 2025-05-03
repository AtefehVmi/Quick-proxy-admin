import React from "react";
import ProxyCard from "@/modules/Settings/ProxyCard";
import residentalIcon from "/public/img/proxies/residental.svg";
import datacenterIcon from "/public/img/proxies/datacenter.svg";
import mobileIcon from "/public/img/proxies/mobile.svg";
import sneakerIcon from "/public/img/proxies/sneaker.svg";
import { getProducts } from "@/services/SSRApi";

export const metadata = {
  title: "Site Settings | Resi.gg Admin",
};

const productIcons = {
  1: residentalIcon,
  2: sneakerIcon,
  3: datacenterIcon,
  4: residentalIcon,
  5: mobileIcon,

  7: mobileIcon,
  8: datacenterIcon,
  9: residentalIcon,
};

async function Settings() {
  const data = await getProducts();

  const products = data
    .filter((product) => product.id !== 6)
    .map((product) => {
      product.icon = productIcons[product.id];
      return product;
    });

  return (
    <div className="flex w-full px-2.5 md:px-5 flex-col gap-5 my-5">
      <div className="flex flex-col gap-5">
        {products.map((proxy, index) => (
          <ProxyCard key={index} proxy={proxy} />
        ))}
      </div>
    </div>
  );
}

export default Settings;
