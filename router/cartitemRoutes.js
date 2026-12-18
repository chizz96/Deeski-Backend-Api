const router = require('express').Router();
const { addToCart,updateCartItem, getCartItems, removeFromCart } = require('../controller/cartItemController');

router.post('/api/cart', addToCart);
router.get('/api/items', getCartItems);
router.patch('/api/update/:id', updateCartItem);
router.delete('/api/remove/:id', removeFromCart);


module.exports = router;