const nodemailer = require('nodemailer')
//const { EMAIL_HOST, EMAIL_PORT, EMAIL_SECUIRTY, EMAIL_USER, EMAIL_PASS} = require('../config/config.js')

const EmailSend = async(EmailTo, EmailSubject, EmailText) => {

    // let  transport= nodemailer.createTransport({
    //     host:"mail.teamrabbil.com",
    //     port:25,
    //     secure:false,
    //     auth:{user:"info@teamrabbil.com",pass:"~sR4[bhaC[Qs"},
    //     tls:{rejectUnauthorized:false}
    // })

    const transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        auth: {
            user: 'alaina.wolf31@ethereal.email',
            pass: 'u7FhM6Y4Cnp8pkHWq4'
        }
    });

    const mailOption = {
        from: 'MERN Ecommerce Solution <alaina.wolf31@ethereal.email>',
        to: EmailTo,
        subject: EmailSubject,
        text: EmailText
    }

    return await transporter.sendMail(mailOption)
}

module.exports = EmailSend