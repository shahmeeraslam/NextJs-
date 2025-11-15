import Link from "next/link";
import { Children } from "react";

export default function Layout(
    {children}
){
    return (
 <> 
        <nav className="flex justify-between p-4 capitalize bg-white text-black  shadow shadow-green-600">
                    <div>
                        <h1>Hello world!</h1>
                    </div>
                    <ul className="flex gap-5 capitalize">
                        <li> 
                            <Link href={"/about"}>
                                about
                            </Link> 
                        </li>
                        <li>
                            <Link href={"./posts/1"}>
                            page 1
                            </Link>
                        </li>
                        <li>
                            <Link href={"./posts/2"}>
                            page 2 
                            </Link>
                        </li>
                    </ul>
                    <div>
                        <button>
                            signup
                        </button>
                    </div>
               </nav>
        <main>
   {children}
        </main>
 </>
    );
}