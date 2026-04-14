import apiServices from "@/services/api"
import { Session } from"next-auth";
import NextAuth, { User } from "next-auth"
import { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions = {
    providers: [
        CredentialsProvider({
            // The name to display on the sign in form (e.g. 'Sign in with...')
            name: 'Credentials',
            // The credentials is used to generate a suitable form on the sign in page.
            // You can specify whatever fields you are expecting to be submitted.
            // e.g. domain, username, password, 2FA token, etc.
            // You can pass any HTML attribute to the <input> tag through the object.
            credentials: {
                email: { label: "Email", type: "email", placeholder: "youe-email@example.com" },
                password: { label: "Password", type: "password", placeholder: "************" },
            },
            async authorize(credentials) {
                const response = await apiServices.signIn(credentials?.email ?? "", credentials?.password ?? "")
                console.log("response:", response);
                
                if (response.message == "success") {
                    const user = {
                        id: response.user.email,
                        name: response.user.name,
                        email: response.user.email,
                        role: response.user.role,
                        token: response.token
                    }
                    return user;
                } else {
                    return null;
                }
            }
        })
    ],
    pages: {
        signIn: '/auth/signin'
    },
    callbacks: {
        async session({ session, token }: { session: Session; token: JWT }) {
                session.user.role = token.role as string;
                session.user.token = token.token as string;
            
            return session;
        },
        async jwt({ token, user }: { token: JWT; user: User }) {
            if (user) {
                token.token = user.token;
                token.role = user.role;
            }
            return token;
        }
    },
    secret: process.env.AUTH_SECRET,
    session: {
        strategy: 'jwt' as any 
    }
};
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST }