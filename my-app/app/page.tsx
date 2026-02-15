import { getServerSession } from "next-auth";
// import { getSession, SessionProvider, signIn, signOut, useSession } from "next-auth/react";
export default function Home() {
  return (
    /*<SessionProvider>
      <RealHome />
    </SessionProvider>*/
    <RealHome />
    )
}
function RealHome(){
  const session = getServerSession();
  return(
    <div>
      {JSON.stringify(session)}
      {/* {session.status === "authenticated" && <button onClick={()=>signOut()}>Logout</button> }
      {session.status === "unauthenticated" && <button onClick={()=>signIn()}>signIn</button>} */}
    </div>
  )
}
