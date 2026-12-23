const postFields = `_id, title, "slug": slug.current, excerpt, publishedAt, views, image,
  "category": category->{ _id, title, "slug": slug.current }`

export const q = {
  breaking: `*[_type == "breakingNews" && defined(text)] | order(_createdAt desc)[0...8]{ _id, text }`,
  categories: `*[_type == "category" && defined(slug.current)] | order(title asc){ _id, title, "slug": slug.current }`,
  posts: `*[_type == "post" && defined(slug.current) && ($category == "" || category->slug.current == $category)]
    | order(publishedAt desc)[0...$limit]{ ${postFields} }`,
  popular: `*[_type == "post" && defined(slug.current)] | order(coalesce(views, 0) desc, publishedAt desc)[0...$limit]{ ${postFields} }`,
post: `*[_type == "post" && slug.current == $slug][0]{ ${postFields}, body, author, _updatedAt }`,
  related: `*[_type == "post" && defined(slug.current) && slug.current != $slug && category->slug.current == $category]
    | order(publishedAt desc)[0...3]{ ${postFields} }`,
  videos: `*[_type == "video"] | order(date desc)[0...$limit]{ _id, title, youtubeUrl, duration, date, image }`,
  events: `*[_type == "event" && defined(date) && date >= $today] | order(date asc)[0...$limit]{ _id, title, date, time, venue }`,
  properties: `*[_type == "property"] | order(_createdAt desc)[0...$limit]{ _id, title, price, city, beds, baths, sqft, image }`,
  rentals: `*[_type == "rental"] | order(_createdAt desc)[0...$limit]{ _id, title, price, city, beds, baths, image }`,
  classes: `*[_type == "classItem"] | order(_createdAt desc)[0...$limit]{ _id, title, phone, image }`,
  restaurants: `*[_type == "restaurant"] | order(_createdAt desc)[0...$limit]{ _id, name, tagline, offer, address, phone, image }`,
  businesses: `*[_type == "business"] | order(category asc, name asc)[0...$limit]{ _id, name, category, phone, address }`,
}
