import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google";
const handler = NextAuth({
    secret: process.env.NEXTAUTH_SECRET,
    providers:[
        CredentialsProvider({
    name: 'Login page',
    credentials: {
      username: { label: "Username", type: "text", placeholder: "surya@gmail.com" },
      password: { label: "Password", type: "password" }
    },
    async authorize(credentials, req) {
     
        const username=credentials?.username;
        const password=credentials?.password;
        const user ={
            name:"surya",
            id:"1",
            username:"greatuchsurya@gmail.com"
    }
    if (user) {
        return user;
    }
    else{
        return null;
    }
  }}),
   GoogleProvider({
    clientId: "process.env.GOOGLE_CLIENT_ID",
    clientSecret: "process.env.GOOGLE_CLIENT_SECRET"
  })
    ]
})

export { handler as GET, handler as POST }