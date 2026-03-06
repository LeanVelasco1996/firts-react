function Cart({item}) {

    return (
        <div className="fixed top-50 w-100 h-80 left-120 bg-gray-100 shadow-xl p-5">
            <h1>Product:</h1>
            <img src={item.productimage} className="h-[15vh] w-fit"/>
            <h1>{item.productname}</h1>
            <h1>{item.productprice}</h1>
        </div>

    )
}
export default Cart;



