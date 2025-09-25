'use client';
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "./Login.schema";
import { LoginFormType } from "./loginType";
import { handleLogin } from "./Login.action";
import { toast } from "sonner";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginForm() {
  const RhfObj = useForm<LoginFormType>({
    resolver: zodResolver(schema)
  });

  const { control, handleSubmit } = RhfObj;

  async function mySubmit(data: LoginFormType) {
    const resOutput = await handleLogin(data);

    if (resOutput === true) {
      toast.success("Logged in successfully!", { position: "top-right", duration: 3000 });
      // redirect to home
      window.location.href = "/";
    } else {
      toast.error(resOutput as string, { position: "top-right", duration: 3000 });
    }
  }

  return (
    <Form {...RhfObj}>
      <form onSubmit={handleSubmit(mySubmit)}>
        <FormField
          control={control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email:</FormLabel>
              <FormControl>
                <Input {...field} type="email" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password:</FormLabel>
              <FormControl>
                <Input {...field} type="password" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full mt-4">Log in</Button>
      </form>
    </Form>
  );
}
