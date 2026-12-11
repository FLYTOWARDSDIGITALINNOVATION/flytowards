import { Helmet } from 'react-helmet-async';

const SITE = 'https://flytowardsdigitalinnovation.com';
const socialImages = {
    '/': '/home_page_header_1772538651078.png',
    '/about': '/about_us_full_page_1772533203943.png',
    '/service': '/service%20market.webp',
    '/services': '/service%20market.webp',
    '/web-development': '/web_development_hero_cyber_1772536127131.webp',
    '/whatsapp-api': '/whatsapp_api_hero_emerald_1772536424875.webp',
    '/seo': '/Digital%20Marketing%20%26%20SEO.webp',
    '/social-media-marketing': '/Digital%20Marketing%20%26%20SEO.webp',
    '/blog': '/blog_editorial_concept_strategic_1772536568037.png',
    '/case-studies': '/gallary.webp',
    '/contact': '/service%20image1.webp',
    '/products': '/Products.jpg.webp',
    '/fly-bill': '/Smart-GST-Invoicing.webp',
    '/products/billing-software': '/Smart-GST-Invoicing.webp',
    '/payroll': '/Payroll.webp',
    '/flyroll': '/Roll.webp',
    '/smart-crm': '/Smart%20CRM.webp',
    '/products/crm-software': '/Smart%20CRM.webp',
    '/products/food-delivery-solution': '/Restaurants%20%26%20Cafes.webp',
    '/products/fix': '/Inventory%20Management.webp',
    '/services/custom-software-development': '/custom-software-dev.jpg',
    '/services/enterprise-software-development': '/enterprise-software-dev.jpg',
    '/services/web-application-development': '/web-app-dev.jpg',
    '/services/mobile-app-development': '/mobile-app-dev.jpg',
    '/services/saas-development': '/saas-dev.jpg',
    '/services/crm-development': '/Smart%20CRM.webp',
    '/services/erp-development': '/enterprise-software-dev.jpg',
    '/services/api-development': '/whatsappapi.webp',
    '/services/cloud-application-development': '/Secure%20Cloud.webp',
    '/services/ai-software-development': '/seragent.webp',
    '/services/business-process-automation': '/Task.webp',
    '/services/software-consulting': '/servicecorporate.webp',
    '/services/software-modernization': '/software-maintenance.jpg',
    '/services/software-maintenance-support': '/software-maintenance.jpg',
    '/services/ui-ux-design': '/serviceredesign.webp',
    '/industries/manufacturing': '/Enterprise%20Scale.webp',
    '/industries/healthcare': '/pharmacy.webp',
    '/industries/education': '/Student.webp',
    '/industries/construction': '/Task.webp',
    '/industries/retail': '/Inventory%20Management.webp',
    '/industries/finance': '/payment.webp',
    '/industries/travel': '/Growth-Strategy.webp',
    '/industries/hospitality': '/Restaurants%20%26%20Cafes.webp',
    '/industries/insurance': '/Secure%20Cloud.webp',
    '/industries/government': '/Digital%20Marketing%20%26%20SEO.webp',
    '/industries/logistics': '/Field-Based%20Employees.webp',
    '/locations/tamilnadu': '/about_us_full_page_1772533203943.png',
    '/locations/chennai': '/about_us_full_page_1772533203943.png',
    '/locations/sankarankovil': '/about_us_full_page_1772533203943.png',
    '/locations/tirunelveli': '/about_us_full_page_1772533203943.png',
    '/careers': '/Empowered%20Teams.webp',
    '/internship': '/Students.png',
    '/gallery': '/gallary.webp',
    '/privacy-policy': '/logo.webp',
    '/terms-and-conditions': '/logo.webp',
};

const SEO = ({
    title,
    description,
    canonical,
    image,
    noindex = false,
}) => {
    const canonicalPath = canonical ? new URL(canonical).pathname.replace(/\/$/, '') || '/' : '/';
    const socialImage = image || `${SITE}${socialImages[canonicalPath] || '/logo.webp'}`;

    return (
        <Helmet>
            {title && <title>{title}</title>}
            {description && <meta name="description" content={description} />}
            <meta name="robots" content={noindex ? "noindex, follow" : "index, follow"} />
            {canonical && <link rel="canonical" href={canonical} />}

            {title && <meta property="og:title" content={title} />}
            {description && <meta property="og:description" content={description} />}
            {canonical && <meta property="og:url" content={canonical} />}
            <meta property="og:type" content="website" />
            <meta property="og:image" content={socialImage} />

            <meta name="twitter:card" content="summary_large_image" />
            {title && <meta name="twitter:title" content={title} />}
            {description && <meta name="twitter:description" content={description} />}
            <meta name="twitter:image" content={socialImage} />
        </Helmet>
    );
};

export default SEO;

