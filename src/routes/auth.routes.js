
import express from 'express';
const router = express.Router();

router.post('/sign-up', (req,res) => {
  res.send('Post /api/auth/sign-up response');
    
});
router.get('/sign-in', (req,res) => {
  res.send('Post /api/auth/sign-in response');
    
});
router.post('/sign-out', (req,res) => {
  res.send('Post /api/auth/sign-out response');
    
});
export default router;