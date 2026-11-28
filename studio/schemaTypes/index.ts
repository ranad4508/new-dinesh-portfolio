import {about} from './documents/about'
import {certificate} from './documents/certificate'
import {education} from './documents/education'
import {experience} from './documents/experience'
import {profile} from './documents/profile'
import {project} from './documents/project'
import {skillCategory} from './documents/skillCategory'
import {cloudImage} from './objects/cloudImage'

export const schemaTypes = [
  // Singletons (one document each)
  profile,
  about,
  // Collections
  project,
  certificate,
  experience,
  education,
  skillCategory,
  // Shared objects
  cloudImage,
]
