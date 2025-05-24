"use client";

export const dynamic = "force-dynamic";

import EnterIcon from "public/icons/enter.svg";
import ArrowRightICon from "public/icons/angle-double-small-right.svg";
import InputText from "@/components/InputText";
import Button from "@/components/Button";
import cn from "@/utils/cn";
import { useState } from "react";
import { toast } from "react-toastify";
import { supabase } from "@/services/supabaseClient";
import { useRouter } from "next/navigation";
import Loader from "@/components/Loader";

const SignInPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
    setLoading(false);

    if (error) {
      if (error.message.toLowerCase().includes("email not confirmed")) {
        toast.info("Please verify your email before signing in.");
        router.replace("/activate/check-email");
      } else {
        toast.error(`Login error: ${error.message}`);
      }
      return;
    }

    const user = data.user;
    toast.success("Logged in!");
    const accessToken = data.session?.access_token;
    if (accessToken) {
      localStorage.setItem("accessToken", accessToken);
    }
    router.replace("/");
  };

  return (
    <div className="bg-login h-screen w-screen flex items-center justify-center">
      <div
        className={cn(
          "rounded-3xl p-6 bg-black-3 shadow-login max-w-[490px] w-full"
        )}
      >
        <div className="flex flex-col items-center justify-center">
          <div className="h-20 w-20 bg-primary-500 flex items-center justify-center">
            <EnterIcon />
          </div>
          <p className="text-2xl font-bold text-white mt-6">Login with Email</p>
        </div>
        <div className="mt-10">
          <InputText
            onChange={(e) => setEmail(e.target.value)}
            label="Email"
            placeholder="Enter your email"
          />
          <InputText
            onChange={(e) => setPassword(e.target.value)}
            className="mt-8"
            label="Password"
            placeholder="Enter your password"
          />

          <Button
            className="py-4 font-semibold w-full mt-10"
            RightIcon={ArrowRightICon}
            onClick={handleLogin}
          >
            {loading ? (
              <>
                <Loader /> Continue
              </>
            ) : (
              "Continue"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
export default SignInPage;
