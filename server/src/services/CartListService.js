const mongoose = require("mongoose")
const CartModel = require("../model/CartModel")

// const CreateCartService = async(req) => {
//     try{
//         let userId = req.user._id
//         let reqBody = req.body
//         reqBody.userId = userId

//         let data = await CartModel.insertOne(reqBody)
//         return {status: "success", data: data}
//     }
//     catch(err){
//         return {status: "fail", message: err.message}
//     }
// }

const CreateCartService = async (req) => {
    try {
      const userId = req.user._id;
      const { productId, size, color, qty } = req.body;
  
      // Check for existing cart item by userId and productId
      const existingItem = await CartModel.findOne({ userId, productId });
  
      if (existingItem) {
        // Update existing cart item
        const updatedItem = await CartModel.findOneAndUpdate(
          { userId, productId },
          { size, color, qty },
          { new: true } // return updated document
        );
  
        return {
          status: "success",
          message: "Cart item updated",
          data: updatedItem,
        };
      } else {
        // Create a new cart item
        const newCartItem = await CartModel.create({
          userId,
          productId,
          size,
          color,
          qty,
        });
  
        return {
          status: "success",
          message: "Cart item created",
          data: newCartItem,
        };
      }
    } catch (err) {
      return {
        status: "fail",
        message: err.message,
      };
    }
  };
  

const UpdateCartService = async(req) => {
    try{
        let userId = req.user._id
        let Id = req.params.Id
        let reqBody = req.body

        let filter = {_id: Id, userId: userId}

        let data = await CartModel.updateOne(filter, {$set: reqBody})
        return {status: "success", data: data}
    }
    catch(err){
        return {status: "fail", message: err.message}
    }
}

const DeleteCartService = async(req) => {
    try{
        let userId = req.user._id
        let reqBody = req.body
        console.log("reqBody", reqBody);
        
        let data = await CartModel.findOne({_id: reqBody.id , userId: userId})
        console.log("data", data)
        if(data){
          reqBody.userId = userId
          let res = await CartModel.deleteOne({ _id: reqBody.id, userId: userId })
          console.log("res", res)
        if(res.deletedCount > 0){
            return {status: "success", message: "Item delete success", data: data}
        }else{
            return {status: "fail", message: "Item delete fail"}
        }
        }
        else{
          return {status: "fail", message: "Item Not found"}
        }  
    }
    catch(err){
        return {status: "fail", message: err.message}
    }
}

const DetailsCartService = async(req) => {

    try{
        let userId = req.user._id
        let MatchStage = {$match: {userId: userId}}

        let JoinWithProduct = {$lookup: {from: "products", localField: "productId", foreignField: "_id", as: "product"}}
        let PorductUnwind = {$unwind: "$product"}

        let JoinWithBrands = {$lookup: {from: "brands", localField: "product.brandID", foreignField: "_id", as: "brand"}}
        let BrandUnwind = {$unwind: "$brand"}

        let JoinWithCategory = {$lookup: {from: "categories", localField: "product.categoryID", foreignField: "_id", as: "category"}}
        let CategoryUnwind = {$unwind: "$category"}

        let projection = {$project: {
            "createdAt": 0, "updatedAt": 0, "product.categoryID": 0, "product.brandID": 0,
            "product.createdAt": 0, "product.updatedAt": 0, "brand._id": 0, "brand.createdAt": 0, "brand.updatedAt": 0,"category._id": 0, "category.createdAt": 0, "category.updatedAt": 0
        }}


        let data = await CartModel.aggregate([
            MatchStage, JoinWithProduct, PorductUnwind, JoinWithBrands, JoinWithCategory,
            BrandUnwind, CategoryUnwind, projection
        ])

       

        return {status: "success", data: data}
    }
    catch(err){
        return {status: "fail", message: err.message}
    }
    
}

module.exports = {
    CreateCartService,
    UpdateCartService,
    DeleteCartService,
    DetailsCartService
}


