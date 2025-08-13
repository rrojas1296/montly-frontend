"use client";
import FormField from "@/components/shared/FormField";
import CloseEyeIcon from "@/components/shared/icons/CloseEyeIcon";
import EmailIcon from "@/components/shared/icons/EmailIcon";
import GoogleIcon from "@/components/shared/icons/GoogleIcon";
import OpenEyeIcon from "@/components/shared/icons/OpenEyeIcon";
import MainButton from "@/components/shared/MainButton";
import LoginImage from "@/assets/images/login.png";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema, SchemaType } from "@/schemas/login.schema";
import { sleep } from "@/lib/sleep";
import LoadingIcon from "@/components/shared/icons/LoadingIcon";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const handlerLoginUser = async (data: SchemaType) => {
    try {
      setLoadingSubmit(true);
      await sleep(2000);

      console.log({ data });
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingSubmit(false);
    }
  };
  return (
    <div className="bg-bg-1 h-screen flex w-screen">
      <section className="w-full lg:w-5/12 2xl:w-4/12 grid place-items-center">
        <form
          onSubmit={handleSubmit(handlerLoginUser)}
          className="max-w-xs w-full grid gap-5"
        >
          <h1 className="text-sm text-text-1 max-w-32">
            Welcome back to {"\n"}
            <span className="text-[28px] font-extrabold">Montly</span>
          </h1>
          <MainButton variant="outlined" className="">
            Login With Google
            <GoogleIcon className="w-6 h-6" />
          </MainButton>
          <div className="relative w-full flex items-center justify-center">
            <div className="absolute top-1/2 w-full h-[1px] bg-border-2" />
            <span className="bg-bg-1 px-2 relative z-10 text-text-2">or</span>
          </div>

          <FormField
            id="email"
            label="Email"
            placeholder="Enter here your email"
            Icon={<EmailIcon className="w-5 h-5 text-text-2 stroke-current" />}
            error={errors.email?.message}
            {...register("email")}
          />
          <FormField
            id="password"
            label="Password"
            placeholder="Enter your password"
            type={showPassword ? "text" : "password"}
            error={errors.password?.message}
            {...register("password")}
            Icon={
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer outline-none h-full"
                type="button"
              >
                {showPassword ? (
                  <CloseEyeIcon className="w-5 h-5 text-text-2 stroke-current" />
                ) : (
                  <OpenEyeIcon className="w-5 h-5 text-text-2 stroke-current" />
                )}
              </button>
            }
          />
          <MainButton type="submit">
            {loadingSubmit && (
              <LoadingIcon className="animate-spin w-5 h-5 stroke-current text-white" />
            )}
            Login
          </MainButton>
          <Link
            href="/forgot-password"
            className="text-sm text-text-2 hover:text-text-1 transition-colors"
          >
            Forgot your password ?
          </Link>
          <Link
            href="/register"
            className="text-sm text-text-2 hover:text-text-1 cursor-pointer transition-colors"
          >
            Dont you have an account ?{" "}
            <span className="text-primary font-bold">Register</span>
          </Link>
        </form>
      </section>
      <section className="w-7/12 2xl:w-8/12 relative hidden lg:block">
        <Image
          alt="Login Image"
          priority
          className="block w-full h-full object-cover"
          src={LoginImage}
          width={1920}
          height={1080}
        />
        <div className="absolute bg-black/60 top-0 left-0 h-full w-full flex items-end p-28">
          <div className="grid gap-4 text-white">
            <p className="text-3xl font-semibold">
              Start to manage your reservation with top AI tools.
            </p>
            <p>Monthly is the best app to manage your reservations for 2025.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoginPage;
