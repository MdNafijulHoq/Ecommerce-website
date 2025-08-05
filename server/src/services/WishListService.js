const mongoose  = require('mongoose');
const WishListModel = require('../model/WishListModel.js')

const SaveWishService = async (req) => {
    try {
      const userId = req.user._id;
      const reqBody = req.body;
  
      if (!reqBody.productId) {
        return { status: "fail", data: "productId is required." };
      }
  
      reqBody.userId = userId;
  
      const filter = {
        productId: new mongoose.Types.ObjectId(reqBody.productId),
        userId: userId,
      };
  
      const existing = await WishListModel.findOne(filter);
  
      if (existing) {
        return { status: "success", message: "Already in wishlist" };
      } else {
        const result = await WishListModel.create(reqBody);
        return { status: "success", data: result };
      }
  
    } catch (err) {
      return { status: "fail", data: err.message };
    }
  };
  
  



const DetailWishService = async(req)=> {
    try{
        let userId = req.user._id;
        let MatchStage = {$match: {userId: userId}}
        console.log("what the matchstage", MatchStage);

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

        let data = await WishListModel.aggregate([
            MatchStage, JoinWithProduct, PorductUnwind, JoinWithBrands, BrandUnwind,
            JoinWithCategory, CategoryUnwind, projection
        ])
        return { status: "success", data: data };

    } catch (err) {
        return { status: "fail", data: err.message };
    }

}

const RemoveWishService= async(req)=> {
    try{
        let userId = req.user._id;
        let reqBody = req.body.productId
        let filter = {
            userId: userId,  
            productId: new mongoose.Types.ObjectId(reqBody),
        };
        let data = await WishListModel.deleteOne(filter)
        if (data.deletedCount === 1) {
            return { status: "success", message: "Remove Success", data: data };
        } else {
            return { status: "fail", message: "No wishlist item found for deletion" };
        }
    } catch (err) {
        return { status: "fail", data: err.message };
    }

}

module.exports = {
    SaveWishService,
    DetailWishService,
    RemoveWishService
}