const Notification = require("../models/notificationModel");

const Student = require("../models/studentModel");

const sendEmail = require("../services/mailService");


// CREATE NOTIFICATION
const createNotification = async (req, res) => {

  try {

    const {
      title,
      message,
      type,
    } = req.body;


    // SAVE TO DATABASE
    const notification = await Notification.create({

      title,

      message,

      type,

    });


    // GET ALL STUDENTS
    const students = await Student.findAll();


    // SEND EMAIL TO ALL STUDENTS
    for (const student of students) {

      if (student.email) {

        await sendEmail(

          student.email,

          title,

          `
            <div style="font-family: Arial; padding:20px;">

              <h2 style="color:blue;">
                ${title}
              </h2>

              <p>
                ${message}
              </p>

              <hr />

              <p>
                Student Management System
              </p>

            </div>
          `
        );
      }
    }


    res.status(201).json({

      message: "Notification Sent Successfully",

      notification,

    });

  } catch (error) {

    res.status(500).json({

      message: error.message,

    });

  }
};


// GET NOTIFICATIONS
const getNotifications = async (req, res) => {

  try {

    const notifications = await Notification.findAll({

      order: [["id", "DESC"]],

    });

    res.status(200).json(notifications);

  } catch (error) {

    res.status(500).json({

      message: error.message,

    });

  }
};

module.exports = {
  createNotification,
  getNotifications,
};