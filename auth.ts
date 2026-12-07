import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt",
  },

  providers: [
    Credentials({
      name: "Admin Login",

      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials) {
        const passwordHash = process.env.ADMIN_PASSWORD_HASH;
        const email = process.env.ADMIN_EMAIL;
        // const passwordHash = process.env["ADMIN_P_HASH"];

        // console.log("Hashe new", passwordHash);
        // console.log(
        //   "Hash value:",
        //   JSON.stringify(passwordHash)
        // );
        
        if (
          typeof credentials.email !== "string" ||
          typeof credentials.password !== "string" ||
          !email ||
          !passwordHash
        ) {
          return null;
        }

        if (credentials.email !== email) {
          return null;
        }

        const passwordMatches = await bcrypt.compare(
          credentials.password,
          passwordHash
        );

        if (!passwordMatches) {
          console.log("Password does not match");
          console.log(passwordHash);
          console.log(credentials.password);
          console.log(credentials.email);
          console.log(email);
          return null;
        }

        return {
          id: "mhk-admin",
          name: "MHK Admin",
          email,
        };
      },
    }),
  ],
});
