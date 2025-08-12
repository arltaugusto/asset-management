import { useState } from "react";
import { useNavigate } from "react-router";
import { SubmitHandler, useForm } from "react-hook-form";

import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { Label } from "@/components/atoms/Label";
import { Spinner } from "@/components/atoms/Spinner";

type Inputs = {
  email: string;
  password: string;
};

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit } = useForm<Inputs>();
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    const { email, password } = data;
    const body = { email, password };
    setIsLoading(true);
    const request = await fetch(
      `${import.meta.env.VITE_APP_BE_URL}/user/login`,
      {
        method: "POST",
        body: JSON.stringify(body),
        headers: {
          "content-type": "application/json",
        },
      },
    );
    if (!request.ok) {
      return;
    }

    const tokens = await request.json();
    setIsLoading(false);
    const { accessToken, refreshToken } = tokens;
    localStorage.setItem("access_token", accessToken);
    localStorage.setItem("refresh_token", refreshToken);
    navigate("/dashboard");
  };
  return (
    <div className="w-full h-full flex items-center justify-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-2xl shadow-2xl flex flex-col space-y-6 p-8 border bg-gray-200 border-blue-400"
      >
        <div className="flex items-start flex-col gap-y-1">
          <Label text="Email" />
          <Input
            className="w-[350px] h-[35px]"
            {...register("email", { required: true })}
          />
        </div>
        <div className="flex items-start flex-col gap-y-1">
          <Label text="Password" />
          <Input
            className="w-[350px] h-[35px]"
            type="password"
            {...register("password", { required: true })}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="flex justify-center items-center"
        >
          {!isLoading ? "Login" : <Spinner className="h-4 text-white w-4" />}
        </Button>
      </form>
    </div>
  );
};

export { Login };
