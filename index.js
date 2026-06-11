import express from 'express';
import bcryptjs from 'bcryptjs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';
import cors from 'cors';
import { main } from './database.js';


//create an express instance and set the port number
const app = express();
const port = 3080;

dns.setServers(['8.8.8.8', '8.8.4.4']);


dotenv.config();

app.use(cors({origin: 'http://localhost:5173' }));

//middleware to parse JSON request bodies
app.use(express.json());


//register 
//login 
//order 

const UserSchema = new mongoose.Schema({
    full_name: String,
    email: String,
    password: String,
    position: String
})

const UserModel = mongoose.model('User', UserSchema);

// create and save product data to the database
// PRODUCT SCHEMA
// product name 
// product price
// product description
// product image url
// user id - to indicate the user that created the product

const ProductSchema = new mongoose.Schema({
    name: String,
    price: Number,
    description: String,
    image_url: String,
    user_id: String
});

const ProductModel = mongoose.model('Product', ProductSchema);

// create -product POST

app.post('/create-product', async (req, res) => {
    const body = req.body;
    console.log("Request body: ", body);

    const product_name = body.name;
    const product_price = body.price;
    const product_description = body.description;
    const product_image_url = body.image_url;
    const product_user_id = body.user_id;

    // create and save the product to the database
    const newProduct = new ProductModel({
        name: product_name,
        price: product_price,
        description: product_description,
        image_url: product_image_url,
        user_id: product_user_id
    });







    // validations checks 
    if (product_name === "") {
        return res.json({
            message: "Product name is required"
        });
    }

    if (product_price === "") {
        return res.json({
            message: "Product price is required and must be a positive number"
        });
    }

    if (product_description === "") {
        return res.json({
            message: "Product description is required"
        });
    }

    if (product_image_url === "") {
        return res.json({
            message: "Product image URL is required"
        });
    }

    if (product_user_id === "") {
        return res.json({
            message: "User ID is required"
        });
    }


    // check if the user id provided exists in the database
    const product_exist = await ProductModel.find({ name: product_name });

    // if (!product_exist) {
    // return res.json({
    //     message: "product exist in the database"
    // });



    // then return it 

    const db_return = await ProductModel.create({
        name: product_name,
        price: product_price,
        description: product_description,
        image_url: product_image_url,
        user_id: product_user_id
    });

    return res.json({ data: db_return });

});








    // fetchall products - ProductModel.find () - to fetch all produtcs from database

    app.get('/fetch-all-products', async (req, res) => {
        const products = await ProductModel.find();
        return res.json({
            message: "Products fetched successfully",
            data: products
        })
    });





    // fetch single products by id productModel.findById () to fetch a single product by id from the database, using the 
    // id sent by the user via the request parameters


    app.get("/fetch-single-product/product_id", async (req, res) => {
        const params = req.params;
        const product_id = params.product_id;

        const singleProduct = await ProductModel.findById(product_id);

        return res.json({
            message: "Product fetched successfully",
            data: singleProduct
        });
    });



    // update product by id - productModel.findByIdAndUpdate () to update a single product by id from the database, using the id sent by the user via the request parameters and the new data sent by the user via the request body

    app.put('/update-product/:id', async (req, res) => {
        const product_id = req.params.id;
        const body = req.body;

        const updatedProduct = await ProductModel.findByIdAndUpdate(product_id, body, { new: true });
        if (!updatedProduct) {
            return res.json({
                message: "Product not found"
            });
        }
        return res.json({
            message: "Product updated successfully",
            data: updatedProduct
        });
    });



    // delete product by id - productModel.findByIdAndDelete () to delete a single product by id from the database, using the id sent by the user via the request parameters
    app.delete('/delete-product/:id', async (req, res) => {
        const product_id = req.params.id;

        const deletedProduct = await ProductModel.findByIdAndDelete(product_id);
        if (!deletedProduct) {
            return res.json({
                message: "Product not found"
            });
        }
    });











// user id: cust_1234567890`
//shipping adress
//billing adress ; '
//items; [product id 1, product id 2, product id 3]
//payment ; card

const OrderSchema = new mongoose.Schema({
    user_id: String,
    shipping_address: String,
    billing_address: String,
    items: [String],
    payment: String
});

const OrderModel = mongoose.model('Order', OrderSchema);

// create order POST

app.post('/create-order', async (req, res) => {
    const body = req.body;
    console.log("Request body: ", body);

    const order_user_id = body.user_id;
    const order_shipping_address = body.shipping_address;
    const order_billing_address = body.billing_address;
    const order_items = body.items;
    const order_payment = body.payment;

    // validations checks
    if (order_user_id === "") {
        return res.json({
            message: "User ID is required"
        });
    }

    if (order_shipping_address === "") {
        return res.json({
            message: "Shipping address is required"
        });
    }

    if (order_billing_address === "") {
        return res.json({
            message: "Billing address is required"
        });
    }

    if (order_items === "") {
        return res.json({
            message: "Items are required"
        });
    }

    if (order_payment === "") {
        return res.json({
            message: "Payment is required"
        });
    }

    const db_return = await OrderModel.create({
        user_id: order_user_id,
        shipping_address: order_shipping_address,
        billing_address: order_billing_address,
        items: order_items,
        payment: order_payment
    });

    return res.json({ data: db_return });

});









// fetchall orders - OrderModel.find () - to fetch all orders from database

app.get('/fetch-all-orders', async (req, res) => {
    const orders = await OrderModel.find();
    return res.json({
        message: "Orders fetched successfully",
        data: orders
    })
});





// fetch single order by id OrderModel.findById () to fetch a single order by id from the database, using the
// id sent by the user via the request parameters

app.get("/fetch-single-order/:order_id", async (req, res) => {
    const params = req.params;
    const order_id = params.order_id;

    const singleOrder = await OrderModel.findById(order_id);

    return res.json({
        message: "Order fetched successfully",
        data: singleOrder
    });
});



// update order by id - OrderModel.findByIdAndUpdate () to update a single order by id from the database, using the id sent by the user via the request parameters and the new data sent by the user via the request body

app.put('/update-order/:id', async (req, res) => {
    const order_id = req.params.id;
    const body = req.body;

    const updatedOrder = await OrderModel.findByIdAndUpdate(order_id, body, { new: true });
    if (!updatedOrder) {
        return res.json({
            message: "Order not found"
        });
    }
    return res.json({
        message: "Order updated successfully",
        data: updatedOrder
    });
});



// delete order by id - OrderModel.findByIdAndDelete () to delete a single order by id from the database, using the id sent by the user via the request parameters
app.delete('/delete-order/:id', async (req, res) => {
    const order_id = req.params.id;

    const deletedOrder = await OrderModel.findByIdAndDelete(order_id);
    if (!deletedOrder) {
        return res.json({
            message: "Order not found"
        });
    }


});



main().then(() => {

    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
}).catch((error) => {
    console.error("Error connecting to the database: ", error);
});











