import { Router } from 'express';
import { createApplication, deleteApplication, getApplication, listApplications, updateApplication } from '../controllers/applicationController.js';
import { protect } from '../middleware/auth.js';
const router = Router();
router.use(protect);
router.route('/').get(listApplications).post(createApplication);
router.route('/:id').get(getApplication).put(updateApplication).delete(deleteApplication);
export default router;
