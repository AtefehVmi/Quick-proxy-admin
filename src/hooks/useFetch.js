"use client";
import { useState, useEffect } from "react";
// import ToastError from "@/utils/ToastError";

function useFetch(
	fetchFunction,
	shouldFetch,
	config = { toastOnError: false },
	...args
) {
	const { toastOnError, toastonSuccess, transform } = config;
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	function fetch(...args) {
		return new Promise((resolve, reject) => {
			let error = "";
			setLoading(true);
			setError(null);
			fetchFunction(...args)
				.then((data) => {
					setLoading(false);
					let transformed = data;
					if (transform) {
						transformed = transform(data);
					}
					setData(transformed);
					resolve(data);
				})
				.catch((err) => {
					setLoading(false);
					if (!err?.response?.status) {
						setError("Something unexpected happened, please try again");
						error = "Something unexpected happened, please try again";
					} else {
						const data = err?.response?.data?.detail;
						if (Array.isArray(data)) {
							setError(data?.[0]);
							error = data?.[0];
						} else {
							setError(err?.response?.data?.detail);
							error = err?.response?.data?.detail;
						}
					}

					if (toastOnError) {
						if (typeof error !== "string") {
							error = "Couldn't complete your action. Please try again later.";
						}
						// ToastError(error);
						console.log(error);
					}
					if (!shouldFetch) {
						reject({ err, text: error });
					}
				});
		});
	}
	useEffect(() => {
		if (shouldFetch) {
			fetch(args);
		}
	}, [shouldFetch, fetchFunction]);

	return { fetch, data, loading, error };
}
export default useFetch;
