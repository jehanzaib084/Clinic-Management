const { Doc } = require('../models/docModel');
const { Pats } = require('../models/patModel');
const { Recept } = require("../models/receptModel");

const billingAmount = async (req, res) => {
    try {
        console.log('billingAmount body:', req.body);
        // normalize phone numbers to Number if possible
        const patPh = req.body.patphno ? Number(req.body.patphno) : undefined;
        const receptPh = req.body.phno ? Number(req.body.phno) : undefined;
        const docName = req.body.name && String(req.body.name).trim();

        const existingPatient = await Pats.findOne({ phno: req.body.patphno });
        if (!existingPatient) {
            return res.status(422).json({ message: 'Patient is not registered' });
        }

        const doc = await Doc.findOne({ name: docName });
        if (!doc) {
            return res.status(422).json({ message: 'Doctor is not registered' });
        }

        // ensure receptionist exists (so update targets a valid doc)
        const receptExists = await Recept.findOne({ phno: receptPh || req.body.phno });
        if (!receptExists) {
            return res.status(422).json({ message: 'Receptionist (by phno) not found' });
        }

        const updatedReceipt = await Recept.findOneAndUpdate(
            { phno: receptPh || req.body.phno },
            {
                $push: {
                    doctor: {
                        docObjectId: doc._id,
                        patId: existingPatient._id,
                        amount: req.body.amount,
                    }
                }
            },
            { new: true, upsert: true }
        );

        res.status(200).json({ message: 'Receipt updated successfully', receipt: updatedReceipt });
    } catch (err) {
        console.error(err);
        res.status(500).json("Internal Server Error " + err.message);
    }
};

module.exports = { billingAmount };
