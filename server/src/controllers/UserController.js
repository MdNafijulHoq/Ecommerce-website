const {RegistrationService, SignUpService, CheckUserService, UserOTPService, UserVerifyService, CreateProfileService,
    ReadProfileService
} = require('../services/UserService.js')


const UserRegistration = async (req, res) => {
    let result = await RegistrationService(req, res);
    return res.status(201).json(result)
}

const UserSignIn = async (req, res) => {
    let result = await SignUpService(req, res);
    return res.status(200).json(result)
}

const LogOutUser = async (req, res) => {
    try {
        res.cookie("jwt", "", { maxAge: 0 });
        res.status(200).json({ status: "success", message: "Logout Success" });
      } catch (err) {
        res.status(500).json({status: "fail", message: err.message})
      }
}

const CheckUser = async (req, res) => {
    let result = await CheckUserService(req);
    return res.status(200).json(result)
}


const UserOtp = async(req, res) => {
    let result = await UserOTPService(req)
    return res.status(200).json(result)
}

const VerifyLogin = async(req, res) => {
    let result = await UserVerifyService(req)
    
    if(result['status'] === "success"){
        // * Cookie option
        let cookieOption = {
            expires: new Date(Date.now()+24*60*60*1000),
            httpOnly: false,
        }
        // * set cookie with response
        res.cookie('token', result['token'], cookieOption)
        return res.status(200).json(result)
    }
    else{
        return res.status(200).json(result)
    }
}

const CreateProfile = async(req, res) => {
    let result = await CreateProfileService(req)
    res.status(201).json(result)
}

const ReadProfile = async(req, res) => {
    let result = await ReadProfileService(req)
    res.status(200).json(result)
}

module.exports = {
    UserRegistration,
    UserSignIn,
    LogOutUser,
    CheckUser,
    UserOtp,
    VerifyLogin,
    CreateProfile,
    ReadProfile
}