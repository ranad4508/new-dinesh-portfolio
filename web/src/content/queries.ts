/**
 * One GROQ query fetches everything the page needs. Documents are flattened into the shapes in
 * `src/types` so components never deal with Sanity's raw structure. Keep this in step with the
 * schemas in `studio/schemaTypes`.
 */

/** A `cloudImage` object → { publicId, width, height, alt }. */
const image = (field: string) =>
  `{ "publicId": ${field}.asset.public_id, "width": ${field}.asset.width, "height": ${field}.asset.height, "alt": ${field}.alt }`

export const SITE_QUERY = /* groq */ `{
  "profile": *[_type == "profile"][0]{
    name,
    initials,
    headline,
    tagline,
    heroLeftWord,
    heroRightWord,
    "heroImage": ${image('heroImage')},
    marqueeTech,
    location,
    email,
    phone,
    availability,
    resumeUrl,
    socials[]{ label, "href": url, icon },
    stats[]{ label, value, suffix, decimals },
    seo
  },
  "about": *[_type == "about"][0]{
    "image": ${image('image')},
    lead,
    paragraphs,
    pillars[]{ icon, title, description, tags },
    facts[]{ icon, label, value, detail }
  },
  "skillCategories": *[_type == "skillCategory"] | order(order asc){
    "id": _id,
    title,
    blurb,
    tone,
    span,
    focus,
    skills[]{ name, icon }
  },
  "experience": *[_type == "experience"] | order(startDate desc){
    "id": _id,
    role,
    company,
    "logo": { "publicId": logo.asset.public_id, "width": logo.asset.width, "height": logo.asset.height, "alt": logo.alt, "fit": logoFit },
    startDate,
    endDate,
    bullets,
    tech
  },
  "education": *[_type == "education"] | order(endYear desc){
    "id": _id,
    degree,
    institution,
    location,
    "logo": { "publicId": logo.asset.public_id, "width": logo.asset.width, "height": logo.asset.height, "alt": logo.alt, "fit": logoFit },
    startYear,
    endYear,
    highlights
  },
  "projects": *[_type == "project"] | order(coalesce(featured, false) desc, year desc, _createdAt asc){
    "id": _id,
    title,
    tagline,
    year,
    categories,
    summary,
    details,
    "image": ${image('image')},
    tech,
    liveUrl,
    sourceUrl,
    featured
  },
  "certificates": *[_type == "certificate"] | order(issueDate desc){
    "id": _id,
    title,
    issuer,
    issueDate,
    "image": ${image('image')},
    description,
    skills,
    credentialUrl,
    duration,
    kind,
    thumbFocusY
  }
}`
