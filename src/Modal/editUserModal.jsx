function login() {

    function login({ onClose }) {
        return (
            <>
                <div className=" fixed top-50 left-140">
                    <div className="min-w-100 p-3 rounded bg-white space-y-5 shadow-xl">
                        <h1 className="text-center">Login Form</h1>
                        <input type="text" placeholder="username" className=" border border-black
                    w-full p-2 text-black"/>
                        <input type="text" placeholder="password" className=" border border-black
                    w-full p-2 text-black"/>
                        <div className="flex gap-5">
                            <button className="bg-green-500 text-white px-5 py-2 flex-1 rounded cursor-pointer">login</button>
                            <button className="bg-slate-500 text-white px-5 py-2  rounded cursor-pointer" onClick={onClose}>cancel</button>
                        </div>
                    </div>
                </div>
            </>
        )
    }
}
export default login;