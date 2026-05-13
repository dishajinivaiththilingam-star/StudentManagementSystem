const Result = require("../models/resultModel");


// ADD RESULT
const addResult = async (req, res) => {

    try {

        const result = await Result.create(req.body);

        res.status(201).json({

            message: "Result added successfully",

            result,

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error",

        });
    }
};


// GET RESULTS
const getResults = async (req, res) => {

    try {

        const results = await Result.findAll({

            order: [["id", "DESC"]],

        });

        res.status(200).json(results);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server Error",

        });
    }
};

const deleteResult = async (req, res) => {

    try {

        const result =
            await Result.findByPk(
                req.params.id
            );

        if (!result) {

            return res.status(404).json({

                message:
                    "Result not found",

            });
        }

        await result.destroy();

        res.status(200).json({

            message:
                "Result deleted successfully",

        });

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });

    }
};


const updateResult = async (req, res) => {

    try {

        const result =
            await Result.findByPk(
                req.params.id
            );

        if (!result) {

            return res.status(404).json({

                message:
                    "Result not found",

            });
        }

        await result.update(req.body);

        res.status(200).json({

            message:
                "Result updated successfully",

            result,

        });

    } catch (error) {

        res.status(500).json({

            message: error.message,

        });

    }
};

module.exports = {

    addResult,

    getResults,

    deleteResult,

    updateResult,

};