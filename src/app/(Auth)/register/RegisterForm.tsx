'use client';
import React from 'react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod';
import { schema } from './register.schema';
import { RegisterFormType } from './registerType';
import { handleRegister } from './register.action';
import { toast } from 'sonner';

export default function RegisterForm() {
  const RhfObj = useForm<RegisterFormType>({
    resolver: zodResolver(schema)
  });
  const { control, handleSubmit } = RhfObj;

  async function mySubmit(data: RegisterFormType) {
    const resOutput = await handleRegister(data);

    if (resOutput === true) {
      toast.success("Account created successfully", { position: "top-right", duration: 3000 });
    } else {
      toast.error(resOutput, { position: "top-right", duration: 3000 });
    }
  }

  return (
    <Form {...RhfObj}>
      <form onSubmit={handleSubmit(mySubmit)}>
        <FormField control={control} name="name" render={({ field }) => (
          <FormItem>
            <FormLabel>Username:</FormLabel>
            <FormControl><Input {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={control} name="email" render={({ field }) => (
          <FormItem>
            <FormLabel>Email:</FormLabel>
            <FormControl><Input {...field} type="email" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={control} name="password" render={({ field }) => (
          <FormItem>
            <FormLabel>Password:</FormLabel>
            <FormControl><Input {...field} type="password" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={control} name="rePassword" render={({ field }) => (
          <FormItem>
            <FormLabel>Confirm Password:</FormLabel>
            <FormControl><Input {...field} type="password" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <FormField control={control} name="phone" render={({ field }) => (
          <FormItem>
            <FormLabel>User Phone:</FormLabel>
            <FormControl><Input {...field} type="tel" /></FormControl>
            <FormMessage />
          </FormItem>
        )} />

        <Button type="submit" className="m-2">Register</Button>
      </form>
    </Form>
  );
}
