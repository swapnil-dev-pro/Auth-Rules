import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import toast, { Toaster } from "react-hot-toast";
import { onAuthStateChanged } from "firebase/auth";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

const Login = () => {
  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (user) console.log("User is logged in:", user.email);
  });
  return () => unsubscribe();
}, []);
  const auth = getAuth();
  const navigate = useNavigate();

  const [userInfo, setUserInfo] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!userInfo.email || !userInfo.password) {
      toast.error("Please enter both email and password");
      return;
    }

    signInWithEmailAndPassword(auth, userInfo.email, userInfo.password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log("Logged in:", user);
        toast.success("Login successful!");
navigate("dashbord");
      })
      .catch((error) => {
        console.error(error.message);
        toast.error("Invalid email or password");
      });
  };

  return (
    <>
      <Toaster />
      <Card className="w-[400px] m-auto mt-[50px] max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  onChange={handleInputChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="********"
                  onChange={handleInputChange}
                />
              </div>
              <Button type="submit" className="w-full mt-4">
                Login
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
};

export default Login;
