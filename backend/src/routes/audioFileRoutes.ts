import { Router } from 'express';
import upload from '../middleware/upload';
import {
  uploadAudioFile,
  getAudioFilesByProject,
  getAudioFileById,
  downloadAudioFile,
  updateAudioFile,
  deleteAudioFile,
} from '../controllers/audioFileController';

const router = Router();

router.post('/upload', upload.single('audio'), uploadAudioFile);
router.get('/project/:projectId', getAudioFilesByProject);
router.get('/:id', getAudioFileById);
router.get('/:id/download', downloadAudioFile);
router.put('/:id', updateAudioFile);
router.delete('/:id', deleteAudioFile);

export default router;
