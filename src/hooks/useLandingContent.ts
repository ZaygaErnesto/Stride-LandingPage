import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { SectionConfigRaw, TestimonialItem, FAQItem } from '../types/landing'

export function useLandingContent() {
  const [configs, setConfigs] = useState<Record<string, any>>({})
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([])
  const [faqs, setFaqs] = useState<FAQItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      // 1. Fetch landing page config
      const { data: configData, error: configError } = await supabase
        .from('landing_page_config')
        .select('*')
        .eq('is_visible', true)

      if (configError) throw configError

      const configMap: Record<string, any> = {}
      if (configData) {
        configData.forEach((row: SectionConfigRaw) => {
          configMap[row.section_key] = row.content_json
        });
      }

      // 2. Fetch testimonials
      const { data: testimonialData, error: testimonialError } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_visible', true)
        .order('order_index', { ascending: true })

      if (testimonialError) throw testimonialError

      // 3. Fetch FAQs
      const { data: faqData, error: faqError } = await supabase
        .from('faqs')
        .select('*')
        .eq('is_visible', true)
        .order('order_index', { ascending: true })

      if (faqError) throw faqError

      setConfigs(configMap)
      setTestimonials(testimonialData || [])
      setFaqs(faqData || [])
    } catch (err: any) {
      console.error('Error fetching landing content:', err)
      setError(err.message || 'Failed to load content')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { configs, testimonials, faqs, loading, error, refetch: fetchData }
}
