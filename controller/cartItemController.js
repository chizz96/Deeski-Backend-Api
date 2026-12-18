const { cartItem, Cart, Product } = ("../models")

exports.addToCart = async(req, res)=>{
    try{
        const { productId } = req.params
        const { userId } = req.user
        const { quantity } = req.body

        const product = await Product.findByPk(productId)

        if(!product){
            return res.status(404).json({message:"Product Not Found"})

        }
        
        const cart = await Cart.findByPk(cart.userId)
        if(!cart){
            await Cart.create({userId, status: "Active"})
            return res.status(200)

        }

        // const productInCartItem = await Product.findByPk(cartItem.productId)
        //   const cartitems = await cartItem.findByPk(id)

        const productInCartItem = await cartItem.findOne({where: {cartId:cart.id, productId}})
        if(productInCartItem){
            productInCartItem.quantity += quantity
            productInCartItem.productId.price = productInCartItem.productId.price *  productInCartItem.quantity
            await cartItem.save()
            return res.status(200).json({message:"Added to cart"})
        }

        const productPrice = product.price * quantity

        const data = {
            productId,
            cartId: cart.id,
            quantity,
            productPrice
        }

        const cartItem = await cartItem.create(data)

        const response = {
            productImage:product.productImage,
            productName: product.productName,
            quantity: cartItem.quantity,
            price: product.price
        }

        return res.status(201).json({message:"Added to cart", data:response})

        
    }catch (error) {
        res.status(500).json({ message: error.message });
    }
}


exports.updateCartItem = async(req,res)=>{
    try{
        const { id } =  req.params

        const { quantity } = req.body

        const existingcartItem = await cartItem.findByPk(id)

        if(!existingcartItem){
            return res.status(404).json({message:"No item found"})
            
        }

        const product = await Product.findByPk(existingcartItem.productId)
        const increament = cartItem.quantity + quantity

        if(product){
            if(increament){
                product.price *= increament
                await product.save()
            }
        }

        const data = {
            increament
        }

        await existingcartItem.update(data)

        return res.status(200).json({message:"cart updated"})



    }catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

// exports.getCartItems = async(req,res)=>{
//     try{
//         const { userId } = req.user
//         const cartItems = await cartItem.findAll({where: {userId}})
//         return res.status(200).json({data:cartItems})

//     }catch (error) {
//         return res.status(500).json({ message: error.message });
//     }
// }

exports.getCartItems = async(req,res)=>{
    try{
        const { id } = req.params
        const cartItems = await cartItem.findAll(id)
        return res.status(200).json({data:cartItems})
        
    }catch (error) {
        return res.status(500).json({ message: error.message });
    }
}


exports.removeFromCart = async(req,res)=>{
    try{
        const { id } = req.params
        const cartItem = await cartItem.findByPk(id)
        if(!cartItem){
            return res.status(404).json({message:"Item not found"})
        }
        await cartItem.destroy()
        return res.status(200).json({message:"Item removed from cart"})
    }catch (error) {
        return res.status(500).json({ message: error.message });
    }
}