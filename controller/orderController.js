const { Order, User } = require('../models/order')

exports.createOrder = async (req, res) => {
    try {
        const { userId, totalAmount} = req.body;

        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        const data = {
            userId,
            totalAmount,
            status: 'Pending'
        }

        const newOrder = await Order.create(data)

        res.status(201).json({
            message: 'Order created successfully',
            data: newOrder
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getAllOrders = async (req, res) => {
    try {
        const allOrders = await Order.findAll();

        res.status(200).json({
            message: 'Orders retrieved successfully',
            data: allOrders
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getSingleOrder = async (req, res) => {
    try {
        const { id } = req.params;

        const singleOrder = await Order.findByPk(id, {
            attributes: [
                'userId',
                'totalAmount',
                'status'
            ],
            include: [
                {
                    model: User,
                    as: 'user',
                    attributes: [
                        'fullName',
                        'email',
                    ]
                }
            ]
        });

        if (!singleOrder) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        res.status(200).json({
            message: 'Order retrieved successfully',
            data: singleOrder
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.updateOrder = async (req, res) => {
    try {
        const { id } = req.params;

        const singleOrder = await Order.findByPk(id);

        if (!singleOrder) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        await singleOrder.update(req.body);

        res.status(200).json({
            message: 'Order updated successfully',
            data: singleOrder
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteOrder = async (req, res) => {
    try {
        const { id } = req.params;

        const singleOrder = await Order.findByPk(id);

        if (!singleOrder) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        await singleOrder.destroy();

        res.status(200).json({
            message: 'Order deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};