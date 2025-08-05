const {
    SaveWishService,
    DetailWishService,
    RemoveWishService
} = require('../services/WishListService.js')


const SaveWishList = async(req, res)=> {
    let result = await SaveWishService(req)
    return res.status(200).json(result)
}
const WishListDetail = async(req, res)=> {
    let result = await DetailWishService(req)
    return res.status(200).json(result)
}

const RemoveWishList = async(req, res)=> {
    let result = await RemoveWishService(req)
    return res.status(200).json(result)
}

module.exports = {
    SaveWishList,
    WishListDetail, 
    RemoveWishList
}