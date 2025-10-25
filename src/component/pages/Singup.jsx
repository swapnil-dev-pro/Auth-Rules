import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import toast, { Toaster } from 'react-hot-toast';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

const Singup = () => {
  const auth = getAuth();
  // Data
  const [userInfo, SetUserinfo] = useState({
    email: "",
    password: "",
  });

  // Email Input Function
  const handleEmailinput = (e) => {
    SetUserinfo((prev) => {
      return { ...prev, email: e.target.value };
    });
  };

  // Password Input Function
  const handlepasswordinput = (e) => {
    SetUserinfo((prev) => {
      return { ...prev, password: e.target.value };
    });
  }; 

  // Data After Clicked
 const handleSingup = (e) => {
  e.preventDefault();

  if (!userInfo.email || !userInfo.password) {
    toast.error('Credentials are missing');
  } else {
    createUserWithEmailAndPassword(auth, userInfo.email, userInfo.password)
      .then((userCredential) => {
        const user = userCredential.user;
        // console.log(user);
        toast.success('Signup successful!');
      })
      .catch((error) => {
        const errorMessage = error.message;
        // console.log(errorMessage);
        toast.error(errorMessage);
      });
  }
};

  return (
    <>
    <Toaster />
      <Card className="w-[400px] m-auto mt-[50px] max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardAction>
            <Button variant="link">Sign Up</Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSingup}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="albinswapnil@gmail.com(Exp)"
                  // required
                  onChange={handleEmailinput}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input
                  type="password"
                  // required
                  placeholder="&&&&&&&&&"
                  onChange={handlepasswordinput}
                />
              </div>
            </div>
            <Button type="submit" className="w-full mt-[20px]">
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </>
  );
};

export default Singup;
