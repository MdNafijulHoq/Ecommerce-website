const mongoose  = require("mongoose")
const CartModel = require("../model/CartModel")
const ProfileModel = require("../model/ProfileModel")
const InvoiceModel = require("../model/InvoiceModel")
const InvoiceProductsModel = require("../model/InvoiceProductsModel")
const PaymentSettingsModel = require("../model/PaymentSettingsModel")
const axios = require("axios")

const CreateInvoiceService = async (req)=> {
    try{
        let userId = req.user._id
        let cusEmail = req.user.email

        let MatchStage = {$match: {userId: userId}}
        let JoinWithProduct = {$lookup: {from: "products", localField: "productId", foreignField: "_id", as: "product"}}
        let UnwindProduct = {$unwind: "$product"}

        let CartProduct = await CartModel.aggregate([
            MatchStage, JoinWithProduct, UnwindProduct
        ])
        
        // ========== Step-1: Calculate Total Payable & Vat ============
        let totalAmount = 0;
        CartProduct.forEach((element) => {
            let price;
            if(element.product.discount){
                price = parseFloat(element.product.discountPrice)
            }else{
                price = parseFloat(element.product.price)
            }
            totalAmount +=parseFloat(element.qty * price)
        })

        let vat = totalAmount * 0.05 // 5%vat
        let payable = totalAmount + vat

        // ========= Step-2: Prepare Customer Details and Shipping Details ==========
        let profile = await ProfileModel.aggregate([MatchStage])
        let cusDetail = 
            `Name: ${profile[0]['cus_name']}, Email: ${cusEmail}, Address: ${profile[0]['cus_add']}, Phone: ${profile[0]['cus_phone']}`
        ;
        let shipDetail = 
            `Name: ${profile[0]['ship_name']}, Email: ${cusEmail}, Address: ${profile[0]['ship_add']}, City: ${profile[0]['ship_city']},Phone: ${profile[0]['ship_phone']}`
        

        // ======= Step-3: Transaction & Others ID
         let tranId = Math.floor(10000000+Math.random()*90000000)
         let valId = 0
         let deiveryStatus = "Pending"
         let paymentStatus = "pending"

        //  ====== Step-4: Create Invoice - between step 1 to 3

        let createInvoice = await InvoiceModel.insertOne({
                userID: userId,
                payable: payable,
                cus_details: cusDetail,
                ship_details: shipDetail,
                tran_id: tranId,
                payment_status: paymentStatus,
                delivery_status: deiveryStatus,
                total: totalAmount,
                vat: vat,
                val_id: valId
        })

        // ======== Step-5: Create Invoice Product ======
        let invoiceId = createInvoice['_id']
        CartProduct.forEach(async(element)=>{
            await InvoiceProductsModel.insertOne({
                    userID: userId,
                    productID: element['productId'],
                    invoiceID: invoiceId,
                    qty: element['qty'],
                    price: element['product']['discount'] ? element['product']['discountPrice'] : element['product']['price'] ,
                    color: element['color'],
                    size: element['size'],
            })
        })
       
        // ===== Step-6: After create invoice product, Delete product from CartModel ======

        await CartModel.deleteMany({userId: userId}) 

        // =========== Step-7:Prepare SSL Payment ===============
        let PaymentSettings = await PaymentSettingsModel.find()

        const form = new FormData();
        form.append('store_id', PaymentSettings[0]['store_id'])
        form.append('store_passwd', PaymentSettings[0]['store_passwd'])
        form.append('total_amount',payable)
        form.append('currency', PaymentSettings[0]['currency'])
        form.append('tran_id', tranId)

        form.append('success_url', `${PaymentSettings[0]['success_url']}/${tranId}`)
        form.append('fail_url', `${PaymentSettings[0]['fail_url']}/${tranId}`)
        form.append('cancel_url', `${PaymentSettings[0]['cancel_url']}/${tranId}`)
        form.append('ipn_url', `${PaymentSettings[0]['ipn_url']}/${tranId}`)

        form.append('cus_name', profile[0]['cus_name'])
        form.append('cus_email', cusEmail)
        form.append('cus_add1', profile[0]['cus_add'])
        form.append('cus_add2', profile[0]['cus_add'])
        form.append('cus_city', profile[0]['cus_city'])
        form.append('cus_state', profile[0]['cus_state'])
        form.append('cus_postcode', profile[0]['cus_postcode'])
        form.append('cus_country', profile[0]['cus_country'])
        form.append('cus_phone', profile[0]['cus_phone'])
        form.append('cus_fax', profile[0]['cus_fax'])

        form.append('shipping_method', "YES")
        form.append('ship_name', profile[0]['ship_name'])
        form.append('ship_add1', profile[0]['ship_add'])
        form.append('ship_add2', profile[0]['ship_add'])
        form.append('ship_city', profile[0]['ship_city'])
        form.append('ship_state', profile[0]['ship_state'])
        form.append('ship_country', profile[0]['ship_country'])
        form.append('ship_postcode', profile[0]['ship_postcode'])
        form.append('product_name', 'According Invoice')
        form.append('product_category', 'According Invoice')
        form.append('product_profile', 'According Invoice')
        form.append('product_amount', 'According Invoice')

        let SSLRes = await axios.post(PaymentSettings[0]['init_url'], form)
        

        return {status: "success", data: SSLRes.data}

    } catch(err){
        return {status: "fail", data: err.message}
    }
}

const PaymentSuccessService = async (req) => {
    try{
        let tranId = req.params.tranId
        
        if (!tranId) {
            throw new Error("Transaction ID is required");
        }

        const updateResult = await InvoiceModel.updateOne(
            { tran_id: tranId },
          { $set: { payment_status: "success" } }
        );

        if (updateResult.modifiedCount === 0) {
            return { status: "fail", message: "No matching transaction found or already updated" };
        }

        return { status: "success" };

    } catch(err){
        return {status: "fail", data: err.message}
    }

}

const PaymentFailService = async (req) => {
    try{
        let tranId = req.params.tranId
        
        if (!tranId) {
            throw new Error("Transaction ID is required");
        }

        const updateResult = await InvoiceModel.updateOne(
            { tran_id: tranId },
            { $set: { payment_status: "fail" } }
        );

        if (updateResult.modifiedCount === 0) {
            return { status: "fail", message: "No matching transaction found or already updated" };
        }

        return { status: "fail" };

    } catch(err){
        return {status: "fail", data: err.message}
    }

}

const PaymentCancelService = async (req) => {
    try{
        let tranId = req.params.tranId
        
        if (!tranId) {
            throw new Error("Transaction ID is required");
        }

        const updateResult = await InvoiceModel.updateOne(
            { tran_id: tranId }, { $set: { payment_status: "cancel" } }
        );

        if (updateResult.modifiedCount === 0) {
            return { status: "fail", message: "No matching transaction found or already updated" };
        }

        return { status: "cancel" };

    } catch(err){
        return {status: "fail", data: err.message}
    }

}

const PaymentIPNService = async (req) => {
    try{
        let tranId = req.params.tranId
        let status = req.body['status']
        
        if (!tranId) {
            throw new Error("Transaction ID is required");
        }

        const updateResult = await InvoiceModel.updateOne(
            { tran_id: tranId },
            {$set: { payment_status: status } }
        );

        if (updateResult.modifiedCount === 0) {
            return { status: "fail", message: "No matching transaction found or already updated" };
        }

        return { status: "cancel" };

    } catch(err){
        return {status: "fail", data: err.message}
    }

}

const InvoiceListService = async (req) => {
    try{
        let userId = req.user._id
        let invoice = await InvoiceModel.find({userID: userId})
        return { status: "success", data: invoice };

    }catch(err){
        return {status: "fail", data: err.message}
    }
}


const InvoiceProductService = async (req) => {
    try {
      const userId = req.user._id;
      const invoiceID = mongoose.Types.ObjectId.isValid(req.params.invoiceID)
        ? new mongoose.Types.ObjectId(req.params.invoiceID)
        : null;
  
      if (!invoiceID) return { status: "fail", message: "Invalid invoice ID" };
  
      console.log("User:", userId, "Invoice:", invoiceID);
  
      const products = await InvoiceProductsModel.aggregate([
        { $match: { userID: userId, invoiceID: invoiceID } },
        {
          $lookup: {
            from: "products", // make sure this matches real collection name
            localField: "productID",
            foreignField: "_id",
            as: "product"
          }
        },
        { $unwind: "$product" }
      ]);
  
      return { status: "success", data: products };
    } catch (err) {
      return { status: "fail", data: err.message };
    }
  };
  

module.exports = {
    CreateInvoiceService,
    PaymentSuccessService,
    PaymentFailService,
    PaymentCancelService,
    PaymentIPNService,
    InvoiceListService,
    InvoiceProductService
}

