const express = require('express')
const router = express.Router()
const {ProductBrandList, ProductCategoryList, ProductSliderList,
    ProductListByBrand, ProductListByCategory, ProductListByRemark, ProductListBykeyword,
    ProductListBySimilar, ProductDetails, ProductListByReview, ProductListByFilter, CreateProductReview,
    AllProductsList,
    AllProduct
} = require('../controllers/ProductController.js')
const { UserOtp, VerifyLogin,
    CreateProfile, ReadProfile,
    UserRegistration,
    UserSignIn,
    LogOutUser,
    CheckUser,
 } = require('../controllers/UserController.js')
const AuthVerifyMiddleware = require('../middleware/AuthVerifyMiddleware.js')

const {
    SaveWishList,
    WishListDetail, 
    RemoveWishList
} = require('../controllers/WishListController.js')

const {
    CreateCartList,
    UpdateCartList,
    DeleteCartList,
    DetailsCartList
} = require('../controllers/CartListController.js')

const {CreateInvoice, PaymentSuccess,
    PaymentFail,PaymentCancel, PaymentIPN, InvoiceList, InvoiceProductList
} = require('../controllers/InvoiceController.js')

const {FeatureList} = require('../controllers/FeaturesController.js')

// Product related API
router.get('/ProductBrandList', ProductBrandList)
router.get('/ProductCategoryList', ProductCategoryList)
router.get('/ProductSliderList', ProductSliderList)
router.get('/AllProductsList', AllProductsList)
router.get('/AllProduct', AllProduct)
router.get('/ProductListByBrand/:BrandID', ProductListByBrand)
router.get('/ProductListByCategory/:CategoryID', ProductListByCategory)
router.get('/ProductListBySimilar/:CategoryID', ProductListBySimilar)
router.get('/ProductListByRemark/:Remark', ProductListByRemark)
router.get('/ProductListByKeyword/:Keyword', ProductListBykeyword)
router.get('/ProductDetails/:ProductID', ProductDetails)
router.get('/ProductListByReview/:ProductID', ProductListByReview)
router.post('/ProductListByFilter', ProductListByFilter)
// Create Review
router.post('/CreateProductReview',AuthVerifyMiddleware, CreateProductReview)

// User Related API
router.post('/UserRegistration', UserRegistration)
router.post('/UserSignIn', UserSignIn)
router.get('/UserLogOut',AuthVerifyMiddleware, LogOutUser)
router.get('/CheckUser', AuthVerifyMiddleware, CheckUser)

router.get('/UserOTP/:email', UserOtp)
router.get('/VerifyLogin/:email/:otp', VerifyLogin)
router.post('/CreateProfile',  AuthVerifyMiddleware, CreateProfile)
router.get('/ReadProfile', AuthVerifyMiddleware, ReadProfile)

// Wish List
router.put('/SaveWishList',AuthVerifyMiddleware, SaveWishList)
router.delete('/RemoveWishList',AuthVerifyMiddleware, RemoveWishList)
router.get('/WishListDetail',AuthVerifyMiddleware, WishListDetail)

// Cart List
router.post('/CreateCartList',AuthVerifyMiddleware, CreateCartList)
router.put('/UpdateCartList/:Id',AuthVerifyMiddleware, UpdateCartList)
router.delete('/DeleteCartList',AuthVerifyMiddleware, DeleteCartList)
router.get('/DetailsCartList',AuthVerifyMiddleware, DetailsCartList)

// Invoice
router.get('/CreateInvoice',AuthVerifyMiddleware, CreateInvoice)
router.get('/InvoiceList',AuthVerifyMiddleware, InvoiceList)
router.get('/InvoiceProductList/:invoiceID',AuthVerifyMiddleware, InvoiceProductList)

router.post('/PaymentSuccess/:tranId', PaymentSuccess)
router.post('/PaymentFail/:tranId', PaymentFail)
router.post('/PaymentCancel/:tranId', PaymentCancel)
router.post('/PaymentIPN/:tranId', PaymentIPN)

// Features
router.get('/FeatureList', FeatureList)


module.exports = router