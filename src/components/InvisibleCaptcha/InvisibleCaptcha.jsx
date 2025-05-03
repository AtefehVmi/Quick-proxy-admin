import { useEffect, useRef } from "react";
import Loader from "../Loader/Loader";

const InvisibleCaptcha = ({ setToken, token, setLoader }) => {
	const captchaRef = useRef(null);
	useEffect(() => {
		if (!token) {
			window.onloadTurnstileCallback = () => {
				if (captchaRef.current === null) {
					return;
				}
				if (typeof turnstile === "undefined") {
					console.error("turnstile is not defined");
				} else {
					setLoader(<Loader />);
					/*global turnstile:true*/
					/*eslint no-undef: "error"*/
					turnstile.render(captchaRef.current, {
						sitekey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
						callback: function (token) {
							setToken(token);
							setLoader("");
						},
					});
				}
			};
		}
		if (!token) {
			window.onloadTurnstileCallback();
		}
	}, [token]);

	return <div ref={captchaRef} />;
};

export default InvisibleCaptcha;
