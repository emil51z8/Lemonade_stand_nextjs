import Link from "next/link";

function NavBar() {
    return (
        <nav className="bg-white text-white shadow-md">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                
                
                <h1 className="text-xl font-bold tracking-wide text-gray-700">
                    Lemonade stand
                </h1>

                <ul className="flex gap-8 text-lg">
                    <li>
                        <Link
                            href="/"
                            className="hover:text-blue-400 transition duration-200 text-gray-700"
                        >
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/Cart"
                            className="hover:text-blue-400 transition duration-200 text-gray-700"
                        >
                            Cart
                        </Link>
                    </li>
                    <li>
                        <Link
                            href="/Shop"
                            className="hover:text-blue-400 transition duration-200 text-gray-700"
                        >
                            Shop
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default NavBar;