const router = require('express').Router()

const { createOrder, getAllOrders, getSingleOrder, updateOrder, deleteOrder} = require('../controller/orderController')

router.post('/createorder', createOrder)

router.get('/getallorders', getAllOrders)

router.get('/getsingleorder/:id', getSingleOrder)

router.put('/updateorder/:id', updateOrder)

router.delete('/deleteorder/:id', deleteOrder)

module.exports = router