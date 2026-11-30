const { Router } = require('express');
const controller = require('../controllers/habitacionController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = Router();

router.post('/', controller.crear);
router.get('/', controller.listar);
router.get('/:id', controller.obtener);

router.put('/:id', authMiddleware, controller.actualizar);
router.delete('/:id', authMiddleware, controller.eliminar);

module.exports = router;
