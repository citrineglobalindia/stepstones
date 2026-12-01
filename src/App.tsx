import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import { About, Blog, BlogPost, Careers, CaseStudies, Contact, Legal, NotFound, ServiceDetail, Services, Team } from './pages/Pages'

const Admin = lazy(() => import('./admin/Admin'))

export default function App() {
  return (
    <Routes>
      <Route path="admin" element={<Suspense fallback={<div className="min-h-screen bg-ink-900" />}><Admin /></Suspense>} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="about/team" element={<Team />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="case-studies" element={<CaseStudies />} />
        <Route path="case-studies/:slug" element={<CaseStudies />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="contact" element={<Contact />} />
        <Route path="careers" element={<Careers />} />
        <Route path="privacy-policy" element={<Legal page="privacy-policy" />} />
        <Route path="terms-of-service" element={<Legal page="terms-of-service" />} />
        <Route path="documents" element={<Legal page="documents" />} />
        <Route path="help-center" element={<Legal page="help-center" />} />
        <Route path="partners" element={<Legal page="partners" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
