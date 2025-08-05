const FeaturesModel = require('../model/FeaturesModel.js')
const FeatureListService = async (req) => {
    try{
        let data = await FeaturesModel.find()
        return {status: "success", data: data}

    } catch(err){
        return {status: "fail", message: err.message}
    }
}

module.exports = {FeatureListService}