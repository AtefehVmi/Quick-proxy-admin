"use client";
import Image from "next/image";
import Link from "next/link";
import style from "./AuthenticationTemplate.module.css";

import logo from "public/img/full-logo.png";
import authentication from "public/img/authentication-img.png";
// import { getGoogleLoginUrl } from "src/services/Api";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "../Button";

const AutheticationTemplate = ({
  children,
  form,
  loader,
  errorMessage,
  noButton,
}) => {
  const [error, setError] = useState(errorMessage);

  const router = useRouter();

  // const handleOauthRedirect = () => {
  // 	getGoogleLoginUrl()
  // 		.then((data) => {
  // 			router.push(data);
  // 		})
  // 		.catch((err) => {
  // 			if (err?.response?.data?.detail) {
  // 				setError(err?.response?.data?.detail);
  // 			} else {
  // 				setError("An unexpected error has happened, please try again later.");
  // 			}
  // 		});
  // };

  useEffect(() => {
    setError(errorMessage);
  }, [errorMessage]);

  return (
    <div className="pt-2.5 flex flex-col h-screen">
      <Link href={"/"} className="pl-8 lg:pl-16">
        <Image src={logo} alt="resi.gg" />
      </Link>
      <div
        className={`pt-24 flex justify-center lg:items-center 2xl:items-start w-screen lg:gap-20 xl:gap-40 2xl:gap-60 3xl:gap-52 lg:pl-12 ${style.maxContainer}`}
      >
        <div
          className={`flex flex-col gap-7 ${
            form?.className ?? ""
          } w-full lg:mt-14`}
        >
          <p className="font-archivoBlack text-2xl mb-3">{form?.title}</p>
          <form onSubmit={form?.handleSubmit} className="w-full">
            {children}
            <div className="flex flex-col w-full justify-center gap-7">
              {error && <p className="text-error text-center">{error}</p>}
              {!noButton && (
                <Button
                  type="submit"
                  className={
                    "bg-primary w-full rounded-5 font-medium text-base py-3"
                  }
                >
                  {form.buttonName} {loader}
                </Button>
              )}

              <div className="flex gap-1 items-center justify-center">
                <p>{form?.description}</p>
                <Link
                  href={form?.url ?? "/"}
                  className="text-primary underline underline-offset-1 hover:text-primary/80"
                >
                  {form?.urlName}
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AutheticationTemplate;
