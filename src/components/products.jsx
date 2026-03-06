import { useState } from "react";
import Cart from "../Modal/cartModal";

function Products() {
    const products = [
        {
            id:8,
            productname: 'Nike Holiday track jacket',
            productprice: '$1.991',
            productimage:
                'https://static.nike.com/a/images/w_1280,q_auto,f_auto/9849a3d7-90cd-4220-b580-a7f14556bfc4/nike-holiday-25-apparel-collection-ih4369-001-release-date.jpg',
        },
        {
            id:7,
            productname: 'New Balance BP Fleece Hoodie:MT93714',
            productprice: '$1.99',
            productimage:
                'https://cdn.shopify.com/s/files/1/1682/7299/products/mt93714gtry_1_1024x.jpg?v=1571763599',
        },
        {
            id:1,
            productname: 'Nike Boys Legend Swoosh Short Sleeve T-shirt',
            productprice: '$1.99',
            productimage:
                'https://academy.scene7.com/is/image/academy/21095980?$pdp-mobile-gallery-ng$',
        },
        {
            id:2,
            productname: '',
            productprice: '$1.99',
            productimage:
                'https://image-cdn.hypb.st/https://hypebeast.com/image/2021/04/a-ma-maniere-air-jordan-3-dh3434-110-release-date-2.jpg?q=75&w=800&cbr=1&fit=max',
        },
        {
            id:3,
            productname: '',
            productprice: '$1.99',
            productimage:
                'https://i.pinimg.com/736x/37/dd/5a/37dd5a4b6fa453ce4dfe5ed93919cfa9.jpg',
        },
        {
            id:4,
            productname: '',
            productprice: '$1.99',
            productimage:
                'https://tse1.mm.bing.net/th/id/OIP.XyKM-GOivkIXqX0Dx1uhzgHaLz?w=740&h=1180&rs=1&pid=ImgDetMain&o=7&rm=3',
        },
        {
            id:5,
            productname: '',
            productprice: '$1.99',
            productimage:
                'https://tse1.explicit.bing.net/th/id/OIP.Z7-OaibTe5sfeve8cdnX4gHaLz?w=740&h=1180&rs=1&pid=ImgDetMain&o=7&rm=3',
        },
        {
            id:6,
            productname: '',
            productprice: '$1.99',
            productimage:
                'https://tse1.explicit.bing.net/th/id/OIP.9Sb6hFhYQyTe1olz2q_3igHaLG?w=1024&h=1535&rs=1&pid=ImgDetMain&o=7&rm=3',
        },
    ];

    const [showCartModal, setShowCartModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const openCartModal = (item) => {
        setSelectedProduct(item);
        setShowCartModal(true);
    }


    return (
        <>
            <div className=" flex flex-col items-center ">
                <div id="products" className="grid grid-cols-4 gap-4 p-4">
                    {products.map((item) => (
                        <div key={item.id} className="border w-[18vw] p-4 rounded-xl shadow">
                            <img
                                src={item.productimage}
                                className="w-[15vw] h-[40vh] object-cover rounded-lg"
                            />
                            <h2 className="font-bold">{item.productname}</h2>
                            <p>{item.productprice}</p>
                            <button onClick={() => openCartModal(item)} >Add</button>
                        </div>
                    ))}
                </div>
            </div>
            {showCartModal &&
                <Cart item={selectedProduct} />
            }
        </>
    )
}
export default Products;



