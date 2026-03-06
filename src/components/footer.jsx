function Footer() {


    return (
        <>

            <footer className="bg-gray-900 text-white mt-10">
                <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-semibold mb-3">Merks</h2>
                        <p className="text-gray-400 text-sm">
                            Your trusted shop for quality products. Discover the best deals and
                            latest styles all in one place.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="font-semibold mb-3">Navigation</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#home" className="hover:text-white">Home</a></li>
                            <li><a href="#products" className="hover:text-white">Products</a></li>
                            <li><a href="#about" className="hover:text-white">About</a></li>
                            <li><a href="#contact" className="hover:text-white">Contacts</a></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-semibold mb-3">Support</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li className="hover:text-white cursor-pointer">Help Center</li>
                            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                            <li className="hover:text-white cursor-pointer">Terms of Service</li>
                            <li className="hover:text-white cursor-pointer">Shipping</li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="font-semibold mb-3">Subscribe</h3>
                        <p className="text-gray-400 text-sm mb-3">
                            Get updates about new products and offers.
                        </p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full px-3 py-2 rounded-l-md text-black"
                            />
                            <button className="bg-gray-700 hover:bg-gray-600 px-4 rounded-r-md">
                                Join
                            </button>
                        </div>
                    </div>

                </div>

                {/* Bottom bar */}
                <div className="border-t border-gray-700 text-center text-gray-400 text-sm py-4">
                    © {new Date().getFullYear()} Merks. All rights reserved.
                </div>
            </footer>



        </>

    )
}
export default Footer;