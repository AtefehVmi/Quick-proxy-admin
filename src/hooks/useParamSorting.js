import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

/**
 *
 * @param {Record<string, string>} fieldNameToTableIdDict
 */
const useParamSorting = (fieldNameToTableIdDict) => {
	/**
	 * @type {ReturnType<typeof useState<Array<{id: string, desc: boolean}>>>}
	 */
	const [sorting, setSorting] = useState([]);
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	useEffect(() => {
		const params = new URLSearchParams(searchParams);

		const orderingValue = params.get("ordering");

		if (orderingValue) {
			const newSorting = orderingValue
				.split(",")
				.map((item) => {
					const desc = item.charAt(0) === "-";
					const dictKey = desc ? item.slice(1) : item;
					if (fieldNameToTableIdDict[dictKey]) {
						return {
							id: fieldNameToTableIdDict[dictKey],
							desc,
						};
					}
				})
				.filter((item) => !!item);
			setSorting(newSorting);
		}
	}, [new URLSearchParams(searchParams).toString()]);

	/**
	 *
	 * @param {(sorting: Array<{id: string, desc: boolean}>) => Array<{id: string, desc: boolean}>} fn
	 */
	const onSortingChange = (fn) => {
		const newSorting = fn(sorting);

		const newSortingParamValue = newSorting
			.map((item) => {
				const desc = item.desc;
				const fieldName = Object.keys(fieldNameToTableIdDict).filter(
					(key) => fieldNameToTableIdDict[key] === item.id
				);
				if (fieldName.length) {
					return `${desc ? "-" : ""}${fieldName[0]}`;
				}
			})
			.filter((item) => !!item)
			.join(",");

		const newSearchParam = new URLSearchParams({
			ordering: newSortingParamValue.toString(),
		});

		setSorting(newSorting);

		router.push(
			`${pathname}${
				newSearchParam.get("ordering") ? "?" + newSearchParam.toString() : ""
			}`
		);
	};

	return [sorting, onSortingChange];
};

export default useParamSorting;
