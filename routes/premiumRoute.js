const express = require('express');
const router = express.Router();
const controller = require('../controllers/premiumController');

router.get('/', controller.getAll);                 // GET all premiums
router.post('/', controller.create);                // POST new premium
router.delete('/:id', controller.remove);           // DELETE premium by ID
router.put('/:id/renew', controller.renew);         // PUT to renew (update expiry)

module.exports = router;
