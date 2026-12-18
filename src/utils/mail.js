import Mailgen from "mailgen"
import nodemailer from "nodemailer"

const sendEmail = async (options) => {
    const mailGenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Task Manager",
            link: "htps://taskmanagelink.com"
        }
    })


    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent)
    const emailHtml = mailGenerator.generate(options.mailgenContent)

    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS
        }
    })

    const mail = {
        from: "mail:taskmanager@example.com",
        to: options.email,
        subject: options.subject,
        text: emailTextual,
        html: emailHtml
    }

    try {
        await transporter.sendMail(mail)
    } catch (err) {
        console.error("Email server failed silently. Check .env file")
        console.error(err)
    }
}


const emailVerificationMailContent = (username, verificationUrl) => {
    return {
        body: {
            name: username,
            intro: "Welcome to our App! We're excited to have you on baord",
            action: {
                instructions: "To verify your email please click on following button",
                button: {
                    color: "#07b5ff",
                    text: "verify your Email",
                    link: verificationUrl
                }
            },
            outro: "Need Help? Just Reply to this email!"
        }
    }
}


const forgotPasswordMailgenContent = (username, passwordResetUrl) => {
    return {
        body: {
            name: username,
            intro: "We got the request to reset the passwod of your account",
            action: {
                instructions: "To Reset the password please click on following button",
                button: {
                    color: "#f7eb08",
                    text: "Reset the Password",
                    link: passwordResetUrl
                }
            },
            outro: "Need Help? Just Reply to this email!"
        }
    }
}

export {
    emailVerificationMailContent,
    forgotPasswordMailgenContent,
    sendEmail
}