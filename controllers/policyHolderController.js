const PolicyHolder = require('../models/policyHolder');

// @desc    Add a new policyholder
// @route   POST /api/policyholders
// @access  Public or Broker (depending on auth setup)
exports.addPolicyHolder = async (req, res) => {
  try {
    const {
      insured,
      address,
      policyNumber,
      premiumPaid,
      description,
      insuranceCompany,
      policyType,
      expiryDate,
      contact
    } = req.body;

    const newPolicy = new PolicyHolder({
      insured,
      address,
      policyNumber,
      premiumPaid,
      description,
      insuranceCompany,
      policyType,
      expiryDate,
      contact
    });

    const savedPolicy = await newPolicy.save();
    res.status(201).json(savedPolicy);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Failed to add policyholder', error: err.message });
  }

  
  
};
 exports.getAllPolicyHolders = async (req, res) => {
  try {
    const policyHolders = await PolicyHolder.find();
    res.status(200).json(policyHolders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch policyholders', error: err.message });
  }
};
exports.deletePolicyHolder = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPolicyHolder = await PolicyHolder.findByIdAndDelete(id);
    if (!deletedPolicyHolder) {
      return res.status(404).json({ message: 'Policyholder not found' });
    }
    res.status(200).json({ message: 'Policyholder deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete policyholder', error: err.message });
  }
};
exports.updatePolicyHolder = async (req, res) => {
  const { id } = req.params;

  try {
    const updated = await PolicyHolder.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ message: 'Policyholder not found' });
    }
    res.status(200).json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update policyholder', error: err.message });
  }
};



``