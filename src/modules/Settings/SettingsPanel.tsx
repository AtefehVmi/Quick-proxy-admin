"use client";

import React from "react";
import ProxyCard from "@/modules/Settings/ProxyCard";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";

import residentialIcon from "public/img/proxies/residental.svg";
import datacenterIcon from "public/img/proxies/datacenter.svg";
import mobileIcon from "public/img/proxies/mobile.svg";
import sneakerIcon from "public/img/proxies/sneaker.svg";
import { getProducts } from "@/services/Api";

const productIcons: Record<string, any> = {
  residential: residentialIcon,
  sneaker: sneakerIcon,
  datacenter: datacenterIcon,
  lte: mobileIcon,
};

const Settings = () => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.PRODUCTS,
    queryFn: getProducts,
  });

  console.log(data);

  const typesWithPlans = React.useMemo(() => {
    if (!data) return [];

    return data?.map((item: any) => ({
      ...item,
      icon: productIcons[item.product_category] || null,
    }));
  }, [data]);

  const groupedByProduct = React.useMemo(() => {
    if (!data) return [];

    const groups: Record<number, any> = {};

    data.forEach((item: any) => {
      if (!groups[item.product_id]) {
        groups[item.product_id] = {
          id: item.product_id,
          name: item.plan_category + " " + item.product_category,
          icon: productIcons[item.product_category] || null,
          plans: [],
        };
      }
      groups[item.product_id].plans.push(item);
    });

    return Object.values(groups);
  }, [data]);

  return (
    <div className="flex w-full px-2.5 md:px-5 flex-col gap-5 my-5">
      <div className="flex flex-col gap-5">
        {groupedByProduct.map((product: any) => (
          <ProxyCard key={product.id} proxy={product} />
        ))}
      </div>
    </div>
  );
};

export default Settings;
