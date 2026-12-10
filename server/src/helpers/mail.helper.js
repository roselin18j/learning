import transporter from "../config/mail.js";

class MailHelper {

    async sendMail({
        to,
        subject,
        html,
    }) {

        return await transporter.sendMail({
            from: `"NGO Website" <${process.env.MAIL_FROM}>`,
            to,
            subject,
            html,
        });

    }

}

export default new MailHelper();