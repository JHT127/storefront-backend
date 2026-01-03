import { Router, Request, Response } from 'express';
import { UserStore, User } from '../models/user';
import { verifyAuthToken, createToken } from '../middleware/auth';

const router = Router();
const store = new UserStore();

router.get('/', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await store.index();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

router.get('/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await store.show(parseInt(req.params.id));
    res.json(user);
  } catch (error) {
    res.status(404).json({ error: (error as Error).message });
  }
});

router.post('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const user: Omit<User, 'id'> = {
      username: req.body.username,
      first_name: req.body.first_name,
      last_name: req.body.last_name,
      password_digest: req.body.password
    };

    const newUser = await store.create(user);
    const token = createToken({ id: newUser.id as number, username: newUser.username });
    res.json({ user: newUser, token });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.delete('/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const deleted = await store.delete(parseInt(req.params.id));
    res.json(deleted);
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.post('/authenticate', async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;
    const user = await store.authenticate(username, password);
    
    if (user) {
      const token = createToken({ id: user.id as number, username: user.username });
      res.json({ 
        user: {
          id: user.id,
          username: user.username,
          first_name: user.first_name,
          last_name: user.last_name
        },
        token 
      });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

export default router;