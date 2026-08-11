import Router = require('koa-router');
import * as flats from './controllers/flats';
import * as flatsMeta from './controllers/flatsMeta';
import * as profile from './controllers/profile';
import * as profileMeta from './controllers/profileMeta';

const router = new Router();

router.get('/flats', flats.getAll);
router.get('/stats', flatsMeta.getStats);

router.post('/login', flatsMeta.updateLoginMeta);
router.post('/logout', flatsMeta.updateLogoutMeta);

router.get('/profile', profile.getProfile);
router.get('/profileMeta', profileMeta.getProfileMeta);

router.post('/profile', profile.updateProfile);
router.post('/profileMeta', profileMeta.updateProfileMeta);

router.post('/apply', profileMeta.apply);
router.post('/coordinates', profileMeta.pushCoordinates);

export default router;