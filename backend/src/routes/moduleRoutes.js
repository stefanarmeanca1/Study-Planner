import { Router } from 'express'
import { getModules } from '../controllers/moduleController.js'

const router = Router()

router.get('/', getModules)

export default router