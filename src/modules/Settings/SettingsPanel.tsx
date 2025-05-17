"use client";

import React from "react";
import ProxyCard from "@/modules/Settings/ProxyCard";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getProducts } from "@/services/customApi";

import residentalIcon from "public/img/proxies/residental.svg";
import datacenterIcon from "public/img/proxies/datacenter.svg";
import mobileIcon from "public/img/proxies/mobile.svg";
import sneakerIcon from "public/img/proxies/sneaker.svg";

const productIcons: Record<string, any> = {
  residential: residentalIcon,
  sneaker: sneakerIcon,
  datacenter: datacenterIcon,
  lte: mobileIcon,
};

const Settings = () => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.PRODUCTS,
    queryFn: getProducts,
  });

  const typesWithPlans = React.useMemo(() => {
    if (!data?.products) return [];

    return data.products.flatMap((product: any) =>
      product.types.map((type: any) => ({
        ...type,
        productName: product.name,
        productId: product.id,
        icon: productIcons[product.id] || null,
      }))
    );
  }, [data]);

  return (
    <div className="flex w-full px-2.5 md:px-5 flex-col gap-5 my-5">
      <div className="flex flex-col gap-5">
        {typesWithPlans.map((type: any) => (
          <ProxyCard key={type.id} proxy={type} />
        ))}
      </div>
    </div>
  );
};

export default Settings;
