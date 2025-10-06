import Link from "next/link";
import Image from "next/image";
import { auth, signIn, signOut } from "@/auth";

const Navbar = async () => {
    const session = await auth();

    console.log("SESSION", session);

    return <header className="px-5 py-3 bg-white shadow-sm font-work-sans">
        <nav className="flex justify-between items-center">
            <Link href="/">
                <Image src="/logo.png" alt="YC Logo" width={30} height={30} />
            </Link>

            <div className="flex items-center gap-5 text-black">
                {session?.user ? (
                    <>
                        <Link href="/startup/create"><span>Create</span></Link>

                        {/* <button onClick={() => signOut()}><span>Sign out</span></button> */}
                        <form action={async () => {
                            "use server"
                            await signOut({ redirectTo: '/' });
                        }}>
                            <button type="submit">
                                <span>Sign Out</span>
                            </button>
                        </form>

                        <Link href={`/user/${session.user.id}`}><span>{session.user.name}</span></Link>

                    </>
                ) : (
                    <>
                        {/* <button onClick={async () => {
                            "use server"
                            await signIn('github');
                        }}><span>Sign In</span></button> */}

                        <form action={async () => {
                            "use server"
                            await signIn('github');
                        }}>
                            <button type="submit">
                                <span>Sign In</span>
                            </button>
                        </form>

                    </>
                )}

            </div>

        </nav>
    </header>

}

export default Navbar;