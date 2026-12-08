const router = require('express').Router();
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateParcel = require('../middleware/validateParcel');
const c = require('../controllers/parcelController');
router.get('/track/:trackingId', c.trackParcel); // public
router.get('/', authGuard, authorize('agent', 'admin'), c.listAll);
router.post('/', authGuard, authorize('customer'), validateParcel, c.createParcel);
router.get('/my', authGuard, authorize('customer'), c.myParcels);
router.patch('/:id/cancel', authGuard, c.cancelParcel); // owner check inside controller (403)
router.patch('/:id/status', authGuard, authorize('agent', 'admin'), c.advanceStatus);
module.exports = router;
