const {
    CreateCartService,
    UpdateCartService,
    DeleteCartService,
    DetailsCartService
} = require('../services/CartListService.js')

const CreateCartList = async(req, res) => {
    let result = await CreateCartService(req)
    return res.status(200).json(result)
}

const UpdateCartList = async(req, res) => {
    let result = await UpdateCartService(req)
    return res.status(200).json(result)
}

const DeleteCartList = async(req, res) => {
    let result = await DeleteCartService(req)
    return res.status(200).json(result)
}

const DetailsCartList = async(req, res) => {
    let result = await DetailsCartService(req)
    return res.status(200).json(result)
}

module.exports = {
    CreateCartList,
    UpdateCartList,
    DeleteCartList,
    DetailsCartList
}