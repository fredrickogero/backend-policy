const express = require('express');
const router = express.Router();
const { addPolicyHolder, getAllPolicyHolders, deletePolicyHolder, updatePolicyHolder } = require('../controllers/policyHolderController');

router.post('/', addPolicyHolder); // POST /api/policyholders
router.get('/',getAllPolicyHolders);
router.delete('/:id', deletePolicyHolder); // DELETE /api/policyholders/:
router.put('/:id', updatePolicyHolder)

module.exports = router;
