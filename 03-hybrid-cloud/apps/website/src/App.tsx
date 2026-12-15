import { lazy, Suspense } from 'react'
import { Helmet } from 'react-helmet-async'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'

const HomePage=lazy(()=>import('./pages/HomePage'))
const ServicesPage=lazy(()=>import('./pages/ServicesPage'))
const ProductsPage=lazy(()=>import('./pages/ProductsPage'))
const ProductPage=lazy(()=>import('./pages/ProductPage'))
const SolutionsPage=lazy(()=>import('./pages/SolutionsPage'))
const IndustriesPage=lazy(()=>import('./pages/IndustriesPage'))
const AboutPage=lazy(()=>import('./pages/AboutPage'))
const CareersPage=lazy(()=>import('./pages/CareersPage'))
const ContactPage=lazy(()=>import('./pages/ContactPage'))
const NotFoundPage=lazy(()=>import('./pages/NotFoundPage'))

const organization={
  '@context':'https://schema.org','@type':'Organization',name:'Grand Machinato',url:'https://www.grandmachinato.example',
  logo:'https://www.grandmachinato.example/logo-horizontal.svg',description:'A fictional technology solutions organization focused on cloud, data, AI, integration, automation, resilience, and the digital workplace.',
}
export default function App(){return <>
<Helmet><script type="application/ld+json">{JSON.stringify(organization)}</script></Helmet>
<Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-machinato-black text-sm uppercase tracking-widest text-muted">Connecting experience…</div>}>
<Routes><Route element={<Layout/>}><Route index element={<HomePage/>}/><Route path="services" element={<ServicesPage/>}/><Route path="products" element={<ProductsPage/>}/><Route path="products/:slug" element={<ProductPage/>}/><Route path="solutions" element={<SolutionsPage/>}/><Route path="industries" element={<IndustriesPage/>}/><Route path="about" element={<AboutPage/>}/><Route path="careers" element={<CareersPage/>}/><Route path="contact" element={<ContactPage/>}/><Route path="404" element={<NotFoundPage/>}/><Route path="*" element={<NotFoundPage/>}/></Route></Routes>
</Suspense></>}
