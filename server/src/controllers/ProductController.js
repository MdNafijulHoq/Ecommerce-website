const {BrandListService, CategoryListService, SliderListService, ListByAllProductsService,
    ListByBrandService, ListByCategoryService, ListByRemarkService, ListByKeywordService, 
    ListBySimilarService, DetailsService, ReviewService, FilterService, CreateProductReviewService, AllProductService
} = require('../services/ProductService.js')

const ProductBrandList = async(req, res) => {
    let result = await BrandListService()
    return res.status(200).json(result)
}

const ProductCategoryList = async(req, res) => {
    let result = await CategoryListService()
    return res.status(200).json(result)
}

const ProductSliderList = async(req, res) => {
    let result = await SliderListService()
    return res.status(200).json(result)
}

const AllProductsList = async (req, res) => {
    let result = await ListByAllProductsService(req);
    return res.status(200).json(result)
}

const ProductListByBrand = async(req, res) => {
    let result = await ListByBrandService(req)
    return res.status(200).json(result)
}

const ProductListByCategory = async(req, res) => {
    let result = await ListByCategoryService(req)
    return res.status(200).json(result)
}

const ProductListBySimilar = async(req, res) => {
    let result = await ListBySimilarService(req)
    return res.status(200).json(result)
}

const ProductListByRemark = async(req, res) => {
    let result = await ListByRemarkService(req)
    return res.status(200).json(result)
}

const ProductListBykeyword = async(req, res) => {
    let result = await ListByKeywordService(req)
    return res.status(200).json(result)
}

const ProductDetails = async(req, res) => {
    let result = await DetailsService(req)
    return res.status(200).json(result)
}

const ProductListByReview = async(req, res) => {
    let result = await ReviewService(req)
    return res.status(200).json(result)
}

const ProductListByFilter = async(req, res) => {
    let result = await FilterService(req)
    return res.status(200).json(result)
}

const CreateProductReview = async(req, res) => {
    let result = await CreateProductReviewService(req)
    return res.status(200).json(result)
}

const AllProduct = async(req, res) => {
    let result = await AllProductService(req)
    return res.status(200).json(result)
}

module.exports = {ProductBrandList, ProductCategoryList, ProductSliderList, AllProductsList, ProductListByBrand, ProductListByCategory, ProductListByRemark, ProductListBykeyword, ProductListBySimilar, ProductDetails, ProductListByReview, ProductListByFilter, CreateProductReview,
    AllProduct
}