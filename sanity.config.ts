import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { projectId, dataset } from './sanity/env'
import { schemaTypes } from './sanity/schemaTypes'
export default defineConfig({ name: 'bcm', title: 'BCM Tamil Media', projectId: projectId || 'missing', dataset, basePath: '/studio', plugins: [structureTool()], schema: { types: schemaTypes } })
