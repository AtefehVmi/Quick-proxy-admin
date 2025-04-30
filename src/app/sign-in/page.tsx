import EnterIcon from "public/icons/enter.svg";
import ArrowRightICon from "public/icons/angle-double-small-right.svg";
import InputText from "@/components/InputText";
import Button from "@/components/Button";
import cn from "@/utils/cn";

const SignInPage = () => {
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
        <form className="mt-10">
          <InputText label="Email" placeholder="Enter your email" />
          <InputText
            className="mt-8"
            label="Password"
            placeholder="Enter your password"
          />

          <Button
            className="py-4 font-semibold w-full mt-10"
            RightIcon={ArrowRightICon}
          >
            Continue
          </Button>
        </form>
      </div>
    </div>
  );
};
export default SignInPage;
