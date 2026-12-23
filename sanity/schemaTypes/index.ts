import { defineType } from 'sanity'
const f = (name: string, type: string, extra: any = {}) => ({ name, type, ...extra })
const img = () => f('image', 'image', { options: { hotspot: true } })
const slug = () => f('slug', 'slug', { options: { source: 'title' } })
const doc = (name: string, title: string, fields: any[]) =>
  defineType({ name, title, type: 'document', fields, preview: { select: { title: fields[0].name } } })

export const schemaTypes = [
  doc('category', 'Category', [f('title', 'string'), slug()]),
  doc('post', 'News article', [
    f('title', 'string', { validation: (r: any) => r.required() }), slug(),
    f('category', 'reference', { to: [{ type: 'category' }] }), img(),
    f('author', 'string'),
    f('excerpt', 'text', { rows: 3 }), f('body', 'array', { of: [{ type: 'block' }, { type: 'image' }] }),
    f('publishedAt', 'datetime', { initialValue: () => new Date().toISOString() }), f('views', 'number', { initialValue: 0 }),
  ]),
  doc('breakingNews', 'Breaking news (ticker)', [f('text', 'string')]),
  doc('video', 'Video', [f('title', 'string'), f('youtubeUrl', 'url'), f('duration', 'string'), f('date', 'date'), img()]),
  doc('event', 'Community event', [f('title', 'string'), f('date', 'date'), f('time', 'string'), f('venue', 'string')]),
  doc('property', 'Property for sale', [f('title', 'string'), f('price', 'string'), f('city', 'string'), f('beds', 'number'), f('baths', 'number'), f('sqft', 'number'), img()]),
  doc('rental', 'Rental', [f('title', 'string'), f('price', 'string'), f('city', 'string'), f('beds', 'number'), f('baths', 'number'), img()]),
  doc('classItem', 'Class', [f('title', 'string'), f('phone', 'string'), img()]),
  doc('restaurant', 'BC Focus restaurant', [f('name', 'string'), f('tagline', 'string'), f('offer', 'string'), f('address', 'string'), f('phone', 'string'), img()]),
  doc('business', 'Business', [f('name', 'string'), f('category', 'string'), f('phone', 'string'), f('address', 'string')]),
]
