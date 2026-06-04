import express from 'express'
import 'dotenv/config'

import connectDB from './config/dbPostgres.js'
import {corsMiddleware} from './middlewares/cors.js'
import cookieParser from 'cookie-parser'
import path from 'path'
// Importa las funciones constructoras de rutas
import { createInformationRouter } from './routes/start/information.route.js'
import { createSpecificObjectiveRouter } from './routes/start/specific-objetive.route.js'
import { createResearchLineRouter } from './routes/start/research-lines.route.js'
import { createUserRouter } from './routes/user/user.route.js'
import { createArticleRouter } from './routes/articles/articles.route.js'
import { createProjectRouter } from './routes/projects/projects.route.js'
import { createContactRouter } from './routes/contact/contact.route.js'
import { createNetworkLinkRouter } from './routes/members/netwok-link.route.js'
import { createMemberRouter } from './routes/members/members.routes.js'

// Importa tus clases de persistencia (los modelos estáticos)

import { InformationModel } from './models/start/information.model.js'
import { SpecificObjectiveModel } from './models/start/specific-objective.model.js'
import { ResearchLineModel } from './models/start/research-lines.model.js'
import { UserModel } from './models/user/user.model.js'
import { ArticleModel } from './models/articles/articles.model.js'
import { ProjectModel } from './models/projects/projects.model.js'
import { ContactModel } from './models/contact/contact.model.js'
import { NetworkLinkModel } from './models/members/netwok-link.model.js'
import { MemberModel } from './models/members/members.model.js'

await connectDB()

const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(corsMiddleware())
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')))
// Inyección de dependencias a nivel de enrutador
app.use('/api/information', createInformationRouter({ InformationModel }))
app.use('/api/specific-objectives', createSpecificObjectiveRouter({ SpecificObjectiveModel }))
app.use('/api/research-lines', createResearchLineRouter({ ResearchLineModel }))
app.use('/api/users', createUserRouter({ UserModel }))
app.use('/api/articles', createArticleRouter({ ArticleModel }));
app.use('/api/projects', createProjectRouter({ ProjectModel }));
app.use('/api/contacts', createContactRouter({ ContactModel }))
app.use('/api/network-links', createNetworkLinkRouter({ NetworkLinkModel }))
app.use('/api/members', createMemberRouter({ MemberModel }))

const PORT = process.env.PORT ?? 3000
app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`)
})