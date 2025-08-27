const Premium = require('../models/Premium');

exports.getAll = async (req, res) => {
  try {
    const premiums = await Premium.find().sort({ createdAt: -1 });
    res.json(premiums);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching premiums', error: err });
  }
};

exports.create = async (req, res) => {
  try {
    const premium = new Premium(req.body);
    const saved = await premium.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Error creating premium', error: err });
  }
};

exports.remove = async (req, res) => {
  try {
    await Premium.findByIdAndDelete(req.params.id);
    res.json({ message: 'Premium deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting premium', error: err });
  }
};

exports.renew = async (req, res) => {
  try {
    const updated = await Premium.findByIdAndUpdate(
      req.params.id,
      { expiry: req.body.expiry },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Error renewing premium', error: err });
  }
};
