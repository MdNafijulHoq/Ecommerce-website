const mongoose = require('mongoose')

const DataSchema = mongoose.Schema({
    userId: {type: mongoose.Schema.Types.ObjectId, required: true},
    productId: {type: mongoose.Schema.Types.ObjectId, required: true},
}, {
    versionKey: false,
    timestamps: true
})

const WishListModel = mongoose.model("wishes", DataSchema)

module.exports = WishListModel;