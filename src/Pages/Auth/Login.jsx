import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import GoogleSignIn from "../../Components/Shared/googleSignIn";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <div className="hero  min-h-screen">
      <div className="hero-content flex-col">
        <div className="flex flex-col justify-start items-start w-full gap-1 mt-5">
          <h1 className=" text-4xl font-bold">Welcome Back!</h1>
          <p>Sign in with Profast</p>
        </div>
        <div className="card w-full max-w-sm shrink-0 ">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)} className="fieldset">
              <label className="label">Email</label>
              <input
                type="email"
                {...register("email")}
                className="input"
                placeholder="Email"
                required
              />
              <label className="label">Password</label>
              <input
                type="password"
                {...register("password")}
                className="input"
                placeholder="Password"
                required
              />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn2 mt-4">Signin</button>
              <p className="text-sm">
                Don't have an account?
                <Link
                  to="/register"
                  className=" ml-1 text-lime-500 hover:underline text-xs cursor-pointer"
                >
                  Register
                </Link>
              </p>
            </form>
            <p className="text-center text-sm my-3">Or</p>
            <GoogleSignIn></GoogleSignIn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
