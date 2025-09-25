import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import {jwtDecode} from "jwt-decode";

interface DecodedToken {
  id?: string; 
  sub?: string;
  _id?: string;
  iat?: number;
  exp?: number;
}

export const nextAuthConfig: NextAuthOptions = {
  providers: [
    Credentials({
      name: "Fresh Cart",
      credentials: {
        email: { type: "email" },
        password: { type: "password" },
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const res = await fetch(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          }
        );

        const finalRes = await res.json();
        console.log("finalRes authorize:", finalRes);

        if (res.ok && finalRes?.token) {
          const decodeObject = jwtDecode<DecodedToken>(finalRes.token);
          console.log("Decoded Token:", decodeObject);

          return {
            id: decodeObject.id || decodeObject.sub || decodeObject._id || "",
            name: finalRes.user.name,
            email: finalRes.user.email,
            credentialsToken: finalRes.token,
          };
        }

        return null;
      },
    }),
  ],

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async jwt({ token, user }) {
      console.log("jwt callback:", { token, user });

      if (user) {
        (token as any).credentialsToken = (user as any).credentialsToken;
        (token as any).id = (user as any).id;
      }

      return token;
    },

    async session({ session, token }) {
      console.log("session callback:", { session, token });

      if (session.user) {
        (session.user as any).id = (token as any).id as string;
        (session.user as any).credentialsToken = (token as any).credentialsToken;
      }

      return session;
    },
  },

  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24
  },
};
