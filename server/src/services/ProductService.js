const BrandModel = require("../model/BrandModel")
const CategoryModel = require("../model/CategoryModel.js")
const ProductSlidersModel = require("../model/ProductSlidersModel.js")
const ReviewModel = require("../model/ReviewModel.js")
const ProductModel = require("../model/ProductModel.js")

const mongoose = require('mongoose')
const ObjectId = mongoose.Types.ObjectId

const BrandListService = async() => {
    try{
        let data = await BrandModel.find()
        return {status: "success", data: data}
    }
    catch(err){
        return {status: "fail", data: err.message}
    }
}

const CategoryListService = async() => {
   try{
        let data = await CategoryModel.find()
        return {status: "success", data: data}
   }
   catch(err){
        return {status: "fail", data: err.message}
   }
}

const SliderListService = async(req, res) => {
    try{
        let data = await ProductSlidersModel.find()
        return {status: "success", data: data}
    }
    catch(err){
        return {status: "fail", data: err.message}
    }
}

const ListByAllProductsService = async (req) => {
    try{
        // Handle duplicate data in the database
        let data = await ProductModel.find({}).distinct('remark');
        return {status: "success", data: data}
    } catch(err){
        return {status: "fail", data: err.message}
    }
}

const ListByBrandService = async(req) => {
    try{
        let BrandID = new ObjectId(req.params.BrandID)
    
        let MatchStage = {$match: {brandID: BrandID}}
        let JoinWithBrandStage = {$lookup: {from: "brands", localField: "brandID", foreignField: "_id", as: "brand"}}
        let JoinWithCategoryStage = {$lookup: {from: "categories", localField: "categoryID", foreignField: "_id", as: "category"}}

        // convert array to object
        let UnwindBrandStage = {$unwind: "$brand"}
        let UnwindCategoryStage = {$unwind: "$category"}
        
        let Projectionstage = {$project: {'brand._id': 0, 'category._id': 0, 'brandID': 0, 'categoryID': 0, 'createdAt': 0, 'updatedAt': 0, 'brand.createdAt': 0, 'brand.updatedAt': 0, 'category.createdAt': 0, 'category.updatedAt': 0}}

        let data = await ProductModel.aggregate([
            MatchStage, JoinWithBrandStage, JoinWithCategoryStage,UnwindBrandStage, UnwindCategoryStage, Projectionstage
        ])
        
        return {status: "success", data: data}

    }
    catch(err){
        return {status: "fail", data: err.message}
    }
}

const ListByCategoryService = async(req) => {
    try{
        let CategoryID = new ObjectId(req.params.CategoryID)
        let MatchStage = {$match: {categoryID: CategoryID}}
        let JoinWithBrandStage = {$lookup: {from: "brands", localField: "brandID", foreignField: "_id", as: "brand"}}
        let JoinWithCategoryStage = {$lookup: {from: "categories", localField: "categoryID", foreignField: "_id", as: "category"}}
        let UnwindBrandStage = {$unwind: "$brand"}
        let UnwindCategoryStage = {$unwind: "$category"}

        let Projectionstage = {$project: {'brand._id': 0, 'category._id': 0, 'brandID': 0, 'categoryID': 0, 'createdAt': 0, 'updatedAt': 0, 'brand.createdAt': 0, 'brand.updatedAt': 0, 'category.createdAt': 0, 'category.updatedAt': 0}}

        let data = await ProductModel.aggregate([
            MatchStage, JoinWithBrandStage, JoinWithCategoryStage, UnwindBrandStage, UnwindCategoryStage, Projectionstage
        ])
        return {status: "success", data: data}

    }
    catch(err){
        return {status: "fail", data: err.message}
    }
}

const ListBySimilarService = async(req) => {
    try{
        let CategoryID = new ObjectId(req.params.CategoryID)
        let MatchStage = {$match: {categoryID: CategoryID}}
        let LimitStage= {$limit: 5}

        let JoinWithBrandStage = {$lookup: {from: "brands", localField: "brandID", foreignField: "_id", as: "brand"}}
        let JoinWithCategoryStage = {$lookup: {from: "categories", localField: "categoryID", foreignField: "_id", as: "category"}}
        let UnwindBrandStage = {$unwind: "$brand"}
        let UnwindCategoryStage = {$unwind: "$category"}

        let Projectionstage = {$project: {'brand._id': 0, 'category._id': 0, 'brandID': 0, 'categoryID': 0, 'createdAt': 0, 'updatedAt': 0, 'brand.createdAt': 0, 'brand.updatedAt': 0, 'category.createdAt': 0, 'category.updatedAt': 0}}

        let data = await ProductModel.aggregate([
            MatchStage, LimitStage, JoinWithBrandStage, JoinWithCategoryStage, UnwindBrandStage, UnwindCategoryStage, Projectionstage
        ])
        return {status: "success", data: data}

    }
    catch(err){
        return {status: "fail", data: err.message}
    }
}

const ListByRemarkService = async(req) => {
    try{
        let Remark = req.params.Remark
        let MatchStage = {$match: {remark: Remark}}
        let JoinWithBrandStage = {$lookup: {from: "brands", localField: "brandID", foreignField: "_id", as: "brand"}}
        let JoinWithCategoryStage = {$lookup: {from: "categories", localField: "categoryID", foreignField: "_id", as: "category"}}

        let UnwindBrandStage = {$unwind: "$brand"}
        let UnwindCategoryStage = {$unwind: "$category"}

        let Projectionstage = {$project: {'brand._id': 0, 'category._id': 0, 'brandID': 0, 'categoryID': 0, 'createdAt': 0, 'updatedAt': 0, 'brand.createdAt': 0, 'brand.updatedAt': 0, 'category.createdAt': 0, 'category.updatedAt': 0}}


        let data = await ProductModel.aggregate([
            MatchStage, JoinWithBrandStage, JoinWithCategoryStage,UnwindBrandStage, UnwindCategoryStage, Projectionstage
        ])
        return {status: "success", data: data}
    }
    catch(err){
        return {status: "fail", data: err.message}
    }

}

const ListByKeywordService = async(req)=> {
    try{
        // let SearchRegex = {"$regex": req.params.Keyword, "$options": "i"}
        // let SearchParams = [{title: SearchRegex}, {shortDes: SearchRegex}]
        // let SearchQurey = {$or: SearchParams}

        let MatchStage = {$match: {$or: [{title: {$regex: req.params.Keyword, $options: "i"}}, {shortDes: {$regex: req.params.Keyword, $options: "i"}}]}}
        
        let JoinWithBrandStage = {$lookup: {from: "brands", localField: "brandID", foreignField: "_id", as: "brand"}}
        let JoinWithCategoryStage = {$lookup: {from: "categories", localField: "categoryID", foreignField: "_id", as: "category"}}

        let UnwindBrandStage = {$unwind: "$brand"}
        let UnwindCategoryStage = {$unwind: "$category"}

        let Projectionstage = {$project: {'brand._id': 0, 'category._id': 0, 'brandID': 0, 'categoryID': 0, 'createdAt': 0, 'updatedAt': 0, 'brand.createdAt': 0, 'brand.updatedAt': 0, 'category.createdAt': 0, 'category.updatedAt': 0}}


        let data = await ProductModel.aggregate([
            MatchStage, JoinWithBrandStage, JoinWithCategoryStage,UnwindBrandStage, UnwindCategoryStage, Projectionstage
        ])
        return {status: "success", data: data}

    } 
    catch(err){
        return {status: "fail", data: err.message}
    }
}

const DetailsService = async(req) => {
    try{
        let ProductID = new ObjectId(req.params.ProductID)
        let MatchStage = {$match: {_id: ProductID}}
        let JoinWithBrandStage = {$lookup: {from: "brands", localField: "brandID", foreignField: "_id", as: "brand"}}
        let JoinWithCategoryStage = {$lookup: {from: "categories", localField: "categoryID", foreignField: "_id", as: "category"}}
        let JoinWithDetailsStage = {$lookup: {from: "productdetails", localField: "_id", foreignField: "productID", as: "detail"}}

        let UnwindBrandStage = {$unwind: "$brand"}
        let UnwindCategoryStage = {$unwind: "$category"}
        let UnwindDetailStage = {$unwind: "$detail"}

        let Projectionstage = {$project: {'brand._id': 0, 'category._id': 0, 'brandID': 0, 'categoryID': 0, 'createdAt': 0, 'updatedAt': 0, 'brand.createdAt': 0, 'brand.updatedAt': 0, 'category.createdAt': 0, 'category.updatedAt': 0, 'detail.createdAt': 0, 'detail.updatedAt': 0, 'detail.productID': 0}}


        let data = await ProductModel.aggregate([
            MatchStage, JoinWithBrandStage, JoinWithCategoryStage, JoinWithDetailsStage,UnwindBrandStage, UnwindCategoryStage,UnwindDetailStage, Projectionstage
        ])
        return {status: "success", data: data}
    }
    catch(err){
        return {status: "fail", data: err.message}
    }

}

const CreateProductReviewService = async (req) =>{
    try{

        let userId= req.user._id
        console.log("userId", userId)
        let reqBody=req.body;
        reqBody.userID = userId
        let data=await ReviewModel.insertOne(reqBody)
        return {status: "success", data: data}

    }catch(err){
        return {status: "fail", data: err.message}
    }
}

const ReviewService = async(req) => {
    try{
        let ProductID = new ObjectId(req.params.ProductID)
        console.log(ProductID)
        let MatchStage = {$match: {productID: ProductID}}
        let JoinWithProfileStage = {$lookup: {from: "profiles", localField: "userID", foreignField: "userId", as: "profile"}}
        
        let UnwindProfileStage = {$unwind: "$profile"}

        let Projectionstage = {$project: {"_id": 1, "des": 1, "rating": 1, "profile.cus_name":1, "createdAt": 1}}

        let data = await ReviewModel.aggregate([
            MatchStage, JoinWithProfileStage, UnwindProfileStage, Projectionstage
        ])

        return {status: "success", data: data}
    }
    catch(err){
        return {status: "fail", data: err.message}
    }

}

// const ReviewService = async (req) => {
//     try {
//         if (!mongoose.Types.ObjectId.isValid(req.params.ProductID)) {
//             return { status: "fail", message: "Invalid ProductID format" };
//         }

//         let ProductID = new mongoose.Types.ObjectId(req.params.ProductID);

//         // Check if reviews exist
//         let existingReviews = await ReviewModel.find({ productID: ProductID });
//         if (existingReviews.length === 0) {
//             return { status: "fail", message: "No reviews found for this product" };
//         }

//         let MatchStage = { $match: { productID: ProductID } };

//         let JoinWithProfileStage = {
//             $lookup: {
//                 from: "profiles",
//                 localField: "userID",
//                 foreignField: "userID",
//                 as: "profile"
//             }
//         };

//         let UnwindProfileStage = {
//             $unwind: { path: "$profile", preserveNullAndEmptyArrays: true }
//         };

//         let ProjectionStage = {
//             $project: { 'des': 1, 'rating': 1, 'profile.cus_name': 1 }
//         };

//         let data = await ReviewModel.aggregate([
//             MatchStage,
//             JoinWithProfileStage,
//             UnwindProfileStage, ProjectionStage
//         ]);

//         return { status: "success", data: data };

//     } catch (e) {
//         return { status: "fail", data: e.message };
//     }
// };


const FilterService = async(req)=> {
    try{

        // Initialize an empty object to store filtering conditions
        let matchConditions = {}
        // as example - { brandID: new ObjectId('64f8751a502e1b80556da142'),
        // categoryID: new ObjectId('64f875ed502e1b80556da14d')}

        if(req.body['brandID']){
            matchConditions.brandID = new ObjectId(req.body['brandID'])
        }
        if(req.body['categoryID']){
            matchConditions.categoryID = new ObjectId(req.body['categoryID'])
        }
        let MatchStage = {$match: matchConditions}
        // as example - {'$match': {
        //       brandID: new ObjectId('64f8751a502e1b80556da142'),
        //       categoryID: new ObjectId('64f875ed502e1b80556da14d')}
        

        // add new field named numericPrice Under data after execution
        let AddFieldsStage = {$addFields: {numericPrice: {$toInt: "$price"}}}

        // get data from req.body and convert it into Int number
        let priceMin = parseInt(req.body['priceMin'])
        let priceMax = parseInt(req.body['priceMax'])

         // Initialize an empty object to store filtering conditions
        let priceMatchConditions = {}
        //as example - { numericPrice: { '$gte': 500, '$lte': 25000 } } 

        if(!isNaN(priceMin)){
            priceMatchConditions['numericPrice'] = {$gte: priceMin}
        }
        if(!isNaN(priceMax)){
            priceMatchConditions['numericPrice'] = { ...( priceMatchConditions['numericPrice'] || {}), $lte: priceMax}
        }
        let PriceMatchStage = {$match: priceMatchConditions}
        // as example - { '$match': { numericPrice: { '$gte': 500, '$lte': 25000 } } }

        let JoinWithBrandStage = {$lookup: {from: "brands", localField: "brandID", foreignField: "_id", as: "brand"}}
        let JoinWithCategoryStage = {$lookup: {from: "categories", localField: "categoryID", foreignField: "_id", as: "category"}}

        let UnwindBrandStage = {$unwind: "$brand"}
        let UnwindCategoryStage = {$unwind: "$category"}

        let ProjectionStage = {$project: {"categoryID": 0, "brandID": 0, "createdAt": 0, "updatedAt": 0, "brand.createdAt": 0, "brand.updatedAt": 0, "category.createdAt": 0, "category.updatedAt": 0}}


        let data = await ProductModel.aggregate([
            MatchStage, AddFieldsStage, PriceMatchStage, JoinWithBrandStage, JoinWithCategoryStage, UnwindBrandStage, UnwindCategoryStage, ProjectionStage
        ])

        // console.log(matchConditions, MatchStage, AddFieldsStage, priceMin, priceMax, priceMatchConditions,
        //     PriceMatchStage
        // )
        
        return {status: "success", data: data}

    }
    catch(err){
        return {status: "fail", data: err.message}
    }
}

const AllProductService = async (req) => {
    try{
        let JoinWithBrandStage = {$lookup: {from: "brands", localField: "brandID", foreignField: "_id", as: "brand"}}
        let JoinWithCategoryStage = {$lookup: {from: "categories", localField: "categoryID", foreignField: "_id", as: "category"}}

        let UnwindBrandStage = {$unwind: "$brand"}
        let UnwindCategoryStage = {$unwind: "$category"}
        let ProjectionStage = {$project: {"categoryID": 0, "brandID": 0, "createdAt": 0, "updatedAt": 0, "brand.createdAt": 0, "brand.updatedAt": 0, "category.createdAt": 0, "category.updatedAt": 0}}
        let data = await ProductModel.aggregate([
            JoinWithBrandStage, JoinWithCategoryStage, UnwindBrandStage, UnwindCategoryStage, ProjectionStage
        ]);
        return {status: "success", data: data}
    } catch(err){
        return {status: "fail", data: err.message}
    }
}




module.exports = {BrandListService, CategoryListService, SliderListService, 
    ListByBrandService, ListByCategoryService, ListByAllProductsService, ListByRemarkService, ListByKeywordService,
    ListBySimilarService, DetailsService, ReviewService, FilterService, CreateProductReviewService, 
    AllProductService
}