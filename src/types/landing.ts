// TypeScript types for Stride Landing Page & CMS

export interface MenuLink {
  label: string
  url: string
}

export interface NavbarContent {
  cta_text: string
  cta_url: string
  cta_outline_text: string
  cta_outline_url: string
  show_announcement: boolean
  announcement_text: string
  menu_links: MenuLink[]
}

export interface HeroContent {
  headline: string
  sub_headline: string
  cta_primary_text: string
  cta_primary_url: string
  cta_secondary_text: string
  cta_secondary_url: string
  social_proof_text: string
  hero_image_url: string
  show_badge: boolean
  badge_price: string
  badge_response: string
}

export interface PainPointCard {
  icon: string
  title: string
  description: string
}

export interface PainPointsContent {
  title: string
  transition_copy: string
  cards: PainPointCard[]
}

export interface StepCard {
  icon: string
  title: string
  description: string
}

export interface HowItWorksContent {
  title: string
  cta_text: string
  cta_url: string
  steps: StepCard[]
}

export interface FeaturedMentor {
  name: string
  avatar_url: string
  role_label: string
  bio: string
  skills: string[]
  rating: number
  price: string
}

export interface FeaturedMentorsContent {
  title: string
  subtitle: string
  cta_all_text: string
  cta_all_url: string
  mentors: FeaturedMentor[]
}

export interface StatItem {
  label: string
  value: string
}

export interface StatisticsContent {
  title: string
  show_title: boolean
  stats: StatItem[]
}

export interface TestimonialsSectionContent {
  title: string
}

export interface TestimonialItem {
  id: string
  name: string
  role_label: string
  quote: string
  avatar_url: string
  rating: number
  skill_tag: string
  order_index: number
  is_visible: boolean
}

export interface CategoryItem {
  label: string
  url: string
}

export interface SkillCategoriesContent {
  title: string
  cta_text: string
  cta_url: string
  categories: CategoryItem[]
}

export interface MentorCTAContent {
  badge: string
  headline: string
  sub_headline: string
  cta_text: string
  cta_url: string
  footnote: string
  benefits: string[]
}

export interface FAQSectionContent {
  title: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
  order_index: number
  is_visible: boolean
}

export interface FinalCTAContent {
  headline: string
  sub_copy: string
  cta_primary_text: string
  cta_primary_url: string
  cta_secondary_text: string
  cta_secondary_url: string
}

export interface FooterContent {
  tagline: string
  email: string
  copyright: string
  nav_links: MenuLink[]
  legal_links: MenuLink[]
  social_links: MenuLink[]
}

// Global section config mapping
export interface SectionConfigMap {
  navbar: NavbarContent
  hero: HeroContent
  pain_points: PainPointsContent
  how_it_works: HowItWorksContent
  featured_mentors: FeaturedMentorsContent
  statistics: StatisticsContent
  testimonials_section: TestimonialsSectionContent
  skill_categories: SkillCategoriesContent
  mentor_cta: MentorCTAContent
  faq_section: FAQSectionContent
  final_cta: FinalCTAContent
  footer: FooterContent
}

export type SectionKey = keyof SectionConfigMap

export interface SectionConfigRaw {
  section_key: string
  content_json: any
  is_visible: boolean
  updated_at: string
}
