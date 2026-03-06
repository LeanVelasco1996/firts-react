function Contacts({ onClose }) {
    const products = [

    ];

    return (
        <>

            <section id="contact" className="bg-gray-50 py-16 px-4 sm:px-6">
                <div className="max-w-3xl mx-auto">

                    {/* Header */}
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-2">Customer Assistance</h2>
                        <p className="text-gray-600">
                            Need help or want to order? Send us your request and we'll reply soon.
                        </p>
                    </div>

                    {/* Form */}
                    <form className="bg-white rounded-2xlp-6 sm:p-8 space-y-5">

                        {/* Name */}
                        <div>
                            <label className="block text-sm font-semibold mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-semibold mb-1">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                placeholder="09XXXXXXXXX"
                                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500"
                            />
                        </div>

                        {/* Inquiry Type */}
                        <div>
                            <label className="block text-sm font-semibold mb-1">
                                Request Type
                            </label>
                            <select className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500">
                                <option>Product Inquiry</option>
                                <option>Place an Order</option>
                                <option>Delivery Request</option>
                                <option>Bulk Purchase</option>
                                <option>Other Concern</option>
                            </select>
                        </div>

                        {/* Address */}
                        <div>
                            <label className="block text-sm font-semibold mb-1">
                                Delivery Address (if applicable)
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your address"
                                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block text-sm font-semibold mb-1">
                                Order Details / Message
                            </label>
                            <textarea
                                rows="4"
                                placeholder="Example:3 Baggy Pants..."
                                className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
                            ></textarea>
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full bg-gray-600 hover:bg-slate-700 text-white font-semibold py-3 rounded-xl transition"
                        >
                            Send Request
                        </button>

                    </form>
                </div>
            </section>

        </>

    )
}
export default Contacts;



