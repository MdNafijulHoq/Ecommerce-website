const EmailSend = require("../utility/EmailHelper");
const UserModel = require("../model/UserModel.js");
const ProfileModel = require("../model/ProfileModel.js");
const { EncodeToken } = require("../utility/TokenHelper.js");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const RegistrationService = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    if (!name || !email || !password) {
      return { message: "All Field required" };
    }
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    if (!passwordRegex.test(password)) {
      return {
        message: "Strong password required",
      };
    }
    let existUser = await UserModel.find({ email: email });
    if (!existUser) {
      return { status: "Duplicate", data: "User already exist" };
    }
    const salt = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(password, salt);
    let newUser = UserModel({
      name: name,
      email: email,
      password: hashPassword,
    });
    // Generate token
    if (newUser) {
      let token = EncodeToken(newUser.email, newUser._id, res);
      let data = await newUser.save();
      const { password: _, ...userData } = data.toObject();
      return { status: "success", token: token, data: userData };
    }
  } catch (error) {
    return { status: "fail", data: error.message };
  }
};

const SignUpService = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return { message: "All Field required" };
    }
    const user = await UserModel.findOne({ email });
    if (!user) {
      return { message: "Invalid Credentials" };
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return { message: "Invalid Credentials" };
    } else {
      let token = EncodeToken(user.email, user._id, res);
      const { password: _, ...userData } = user.toObject();
      return { status: "success", token: token, data: userData };
    }
  } catch (error) {
    return { status: "fail", data: error.message };
  }
};

const CheckUserService = async (req) => {
  try {
    let user = req.user;
    console.log(user);
    return { status: "success", data: user };
  } catch (error) {
    return { status: "fail", data: error.message };
  }
};

const UserOTPService = async (req) => {
  try {
    let email = req.params.email;

    let code = Math.floor(100000 + Math.random() * 900000);
    let EmailText = `Your Verification Code is ${code}`;
    let EmailSubject = "Email Verification";
    await EmailSend(email, EmailSubject, EmailText);

    let filter = { email: email };
    let updateDoc = {
      $set: {
        otp: code,
      },
    };
    let options = { upsert: true };
    let data = await UserModel.updateOne(filter, updateDoc, options);

    return {
      status: "success",
      data: "6 digit OTP has been send to your provided Email",
      data: data,
    };
  } catch (err) {
    return { status: "fail", data: err.message };
  }
};

const UserVerifyService = async (req) => {
  try {
    let email = req.params.email;
    let otp = req.params.otp;

    // Count the users with matching email and OTP
    let total = await UserModel.countDocuments({ email: email, otp: otp });
    console.log(total);

    if (total === 1) {
      // Fetch user ID
      let user = await UserModel.findOne({ email: email, otp: otp }).select(
        "_id"
      );

      if (!user) {
        return { status: "fail", message: "User not found" };
      }

      // Generate token
      let token = EncodeToken(email, user._id.toString());

      // Update OTP to "0" after verification
      await UserModel.updateOne({ email: email }, { $set: { otp: "0" } });

      return { status: "success", token: token, message: "Valid OTP" };
    } else {
      return { status: "fail", message: "Invalid OTP or Email" };
    }
  } catch (err) {
    return { status: "fail", data: err.message };
  }
};

// Also update profile from here
const CreateProfileService = async (req) => {
  try {
    let userId = req.user._id;
    let reqBody = req.body;
    reqBody.userId = userId;

    let data = await ProfileModel.updateOne(
      { userId: userId },
      { $set: reqBody },
      { upsert: true }
    );
    return { status: "success", message: "Profile Save Success", data: data };
  } catch (err) {
    return { status: "fail", data: err.message };
  }
};

const ReadProfileService = async (req) => {
  try {
    let userId = req.user._id;

    if (mongoose.Types.ObjectId.isValid(userId)) {
      let data = await ProfileModel.find({
        userId: new mongoose.Types.ObjectId(userId),
      });
      return { status: "success", data: data };
    }
    return { status: "fail", data: "Invalid User ID" };
  } catch (err) {
    return { status: "fail", data: err.message };
  }
};

module.exports = {
  RegistrationService,
  SignUpService,
  UserOTPService,
  CheckUserService,
  UserVerifyService,
  CreateProfileService,
  ReadProfileService,
};
