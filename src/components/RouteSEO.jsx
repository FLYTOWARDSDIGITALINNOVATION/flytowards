import { useLocation } from 'react-router-dom';
import SEO from './SEO';

const SITE = 'https://flytowardsdigitalinnovation.com';

// Metadata for routes whose page components do not provide their own SEOHead.
const routeSEO = {
    '/': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/'],
    '/about': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/about'],
    '/service': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/service'],
    '/web-development': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/web-development'],
    '/whatsapp-api': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/whatsapp-api'],
    '/seo': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/seo'],
    '/social-media-marketing': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/social-media-marketing'],
    '/blog': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/blog/'],
    '/blog/how-to-grow-your-business-online': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/blog/how-to-grow-your-business-online/', false, 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop'],
    '/case-studies': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/case-studies'],
    '/services/custom-software-development': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/custom-software-development'],
    '/services/enterprise-software-development': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/enterprise-software-development'],
    '/services/web-application-development': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/web-application-development/'],
    '/services/mobile-app-development': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/mobile-app-development'],
    '/services/saas-development': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/saas-development'],
    '/services/crm-development': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/crm-development'],
    '/services/erp-development': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/erp-development'],
    '/services/api-development': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/api-development'],
    '/services/cloud-application-development': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/cloud-application-development/'],
    '/services/ai-software-development': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/ai-software-development'],
    '/services/business-process-automation': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/business-process-automation'],
    '/services/software-consulting': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/software-consulting'],
    '/services/software-modernization': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/software-modernization'],
    '/services/software-maintenance-support': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/software-maintenance-support'],
    '/services/ui-ux-design': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/services/ui-ux-design'],
    '/products': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/products'],
    '/fly-bill': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/fly-bill'],
    '/products/billing-software': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/products/billing-software'],
    '/payroll': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/payroll'],
    '/flyroll': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/flyroll'],
    '/smart-crm': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/smart-crm'],
    '/products/crm-software': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/products/crm-software'],
    '/products/food-delivery-solution': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/products/food-delivery-solution'],
    '/products/fix': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/products/fix'],
    '/industries': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries'],
    '/industries/manufacturing': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries/manufacturing'],
    '/industries/healthcare': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries/healthcare'],
    '/industries/education': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries/education'],
    '/industries/construction': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries/construction'],
    '/industries/retail': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries/retail'],
    '/industries/finance': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries/finance'],
    '/industries/travel': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries/travel'],
    '/industries/hospitality': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries/hospitality/'],
    '/industries/insurance': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries/insurance/'],
    '/industries/government': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries/government/'],
    '/industries/logistics': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/industries/logistics'],
    '/locations/tamilnadu': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/locations/tamilnadu/'],
    '/locations/chennai': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/locations/chennai/'],
    '/locations/sankarankovil': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/locations/sankarankovil/'],
    '/locations/tirunelveli': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/locations/tirunelveli/'],
    '/careers': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/careers'],
    '/internship': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/internship'],
    '/gallery': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/gallery'],
    '/contact': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/contact'],
    '/privacy-policy': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/privacy-policy'],
    '/terms-and-conditions': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/terms-and-conditions'],
    '/admin': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/admin', true],
    '/admin/create-blog': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/admin/create-blog', true],
};

const aliases = {
    '/services': '/service', '/services/': '/service',
    '/services/web-development': '/web-development', '/service/web-development': '/web-development',
    '/services/whatsapp-api': '/whatsapp-api', '/service/whatsapp-api': '/whatsapp-api',
    '/products/fly-bill': '/fly-bill', '/product/fly-bill': '/fly-bill',
    '/products/payroll': '/payroll', '/products/payroll-software': '/payroll', '/product/payroll': '/payroll',
    '/products/flyroll': '/flyroll',
    '/products/smart-crm': '/smart-crm', '/product/smart-crm': '/smart-crm',
};

export default function RouteSEO() {
    const { pathname } = useLocation();
    const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
    const entry = routeSEO[path] || routeSEO[aliases[path]] || (path !== pathname ? routeSEO[pathname] : null);
    // Keep SEO metadata present on every routed page, including routes added
    // before their page-specific metadata has been listed above.
    const fallback = [
        'Custom Software Development Company | Fly Towards',
        'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.',
        path,
    ];

    const [title, description, canonical, noindex = false] = entry || fallback;
    return <SEO title={title} description={description} canonical={`${SITE}${canonical}`} noindex={noindex} />;
}
