function About() {
    const products = [

    ];

    return (
        <>


            <section id="about" className="min-h-screen bg-white px-4 sm:px-6 py-20 sm:py-24">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-start">
                    <div className="w-full md:w-1/2">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
                            <img src="https://images.unsplash.com/photo-1648132907591-a449c3de3072?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fGNsb3RoaW5nJTIwbW9kZWxzfGVufDB8fDB8fHww"
                                className="rounded-2xl shadow-lg object-cover h-32 sm:h-40 w-full" />
                            <img src="https://images.unsplash.com/photo-1639747658423-1b00fee36582?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTN8fGNsb3RoaW5nJTIwbW9kZWxzfGVufDB8fDB8fHww"
                                className="rounded-2xl shadow-lg object-cover h-32 sm:h-40 w-full" />
                            <img src="https://images.unsplash.com/photo-1637499947866-123046e704b8?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                className="rounded-2xl shadow-lg object-cover h-32 sm:h-40 w-full" />
                            <img src="https://images.unsplash.com/photo-1629542001660-f18a056c32d3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODh8fGNsb3RoaW5nJTIwbW9kZWxzfGVufDB8fDB8fHww"
                                className="rounded-2xl shadow-lg object-cover h-32 sm:h-40 w-full" />
                            <img src="https://images.unsplash.com/photo-1675095524968-f94d3c6f9b78?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                className="rounded-2xl shadow-lg object-cover h-32 sm:h-40 w-full" />
                            <img src="https://images.unsplash.com/photo-1631731632261-1cada4d2c64a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                className="rounded-2xl shadow-lg object-cover h-32 sm:h-40 w-full" />
                            <img src="https://wwd.com/wp-content/uploads/2016/09/mulier-s17-horiz.jpg?w=1000&h=563&crop=1 "
                                className="rounded-2xl shadow-lg object-cover h-32 sm:h-40 w-full sm:col-span-3" />
                        </div>
                    </div>


                    <div className="w-full md:w-1/2 text-center md:text-left flex flex-col">
                        <h1 className="text-3xl sm:text-4xl font-bold mb-6">About Us</h1>

                        <p className="text-gray-600 leading-relaxed text-base sm:text-lg mb-10">
                            <span className="font-semibold text-green-600">Ejoys Sari-sari Store</span>{" "}
                            is your friendly neighborhood shop providing affordable snacks, drinks,
                            and everyday essentials. We are committed to serving our community with
                            convenient, quick, and reliable service.
                            <br /><br />
                            We aim to make daily shopping easy, accessible, and budget-friendly
                            for every customer.
                        </p>
                    </div>
                </div>
            </section>


        </>

    )
}
export default About;



