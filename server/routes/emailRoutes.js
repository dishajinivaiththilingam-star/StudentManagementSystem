const express = require("express");

const router = express.Router();

const sendEmail =
require("../controllers/emailController");

router.post(
    "/send",
    async (req, res) => {

        try {

            const {
                to,
                subject,
                text
            } = req.body;

            await sendEmail(
                to,
                subject,
                text
            );

            res.status(200).json({

                success: true,
                message:
                    "Email Sent Successfully",

            });

        } catch (error) {

            res.status(500).json({

                success: false,
                message:
                    "Failed to Send Email",

            });

        }
    }
);

module.exports = router;