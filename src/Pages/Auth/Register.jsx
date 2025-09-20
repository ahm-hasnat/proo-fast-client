import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import useAuth from "../../Hooks/useAuth";
import GoogleSignIn from "../../Components/Shared/googleSignIn";

const Register = () => {
  const {createUser} = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    console.log(data);
    createUser(data.email,data.password)
    .then(result =>{
      console.log(result.user);
    })
    .catch(error =>{
      console.error(error);
    })
  };
  return (
    <div className="hero  min-h-screen">
      <div className="hero-content flex-col">
        <div className="flex flex-col justify-start items-start w-full gap-1 mt-5">
          <h1 className=" text-4xl font-bold">Create an Account</h1>
          <p>Register with Profast</p>
        </div>
        <div className="card w-full max-w-sm shrink-0 ">
          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)} className="fieldset">
              <label className="label">Name</label>
              <input
                type="email"
                {...register("name")}
                className="input"
                placeholder="name"
                required
              />
              <label className="label">Email</label>
              <input
                type="email"
                {...register(
                  "email",

                  { required: true }
                )}
                className="input"
                placeholder="Email"
              />

              {errors.email?.type === "required" && (
                <p className="text-xs text-red-600">Email is required</p>
              )}

              <label className="label">Password</label>
              <input
                type="password"
                {...register("password", {
                  minLength: 6,
                  required: true,
                })}
                className="input"
                placeholder="Password"
              />
              {errors.password?.type === "required" && (
                <p className="text-xs text-red-600">Password is required</p>
              )}
              {errors.password?.type === "minLength" && (
                <p className="text-xs text-red-600">
                  Password must be 6 characters or longer
                </p>
              )}
              <div></div>
              <button type="submit" className="btn btn2 mt-4">Register</button>
              <p className="text-sm">
                Already have an account?
                <Link
                  to="/signin"
                  className=" ml-1 text-lime-500 hover:underline text-xs cursor-pointer"
                >
                  Login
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

export default Register;
