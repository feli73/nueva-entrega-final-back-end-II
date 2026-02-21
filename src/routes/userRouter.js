import userController from '../controllers/userController.js';
import { Router } from 'express';
import passport from '../config/passportConfig.js';
import { authorizeRole } from '../middleware/authorization.js';

 const router = Router();


 router.post('/', userController.create);
 router.get('/', userController.getAll);
 router.get('/:id', userController.getById);

 router.put('/:id', passport.authenticate("jwt", { session: false }), 
 authorizeRole("user"), userController.update );


router.delete('/:id',
  passport.authenticate("jwt", { session: false }),
  authorizeRole("user"), userController.delete
);




export default router;










