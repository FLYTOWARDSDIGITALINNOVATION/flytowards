import { useLocation } from 'react-router-dom';
import SEO from './SEO';

const SITE = 'https://flytowardsdigitalinnovation.com';

// Metadata for routes whose page components do not provide their own SEOHead.
const routeSEO = {
    '/': ['Custom Software Development Company | Fly Towards', 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.', '/'],
    '/about': ['About Fly Towards Digital Innovation', 'Meet Fly Towards Digital Innovation, a software and digital services company building practical technology solutions for businesses.', '/about'],
    '/service': ['Software Development & Digital Services | Fly Towards', 'Explore software development, web, mobile, digital marketing and business automation services from Fly Towards Digital Innovation.', '/service'],
    '/web-development': ['Website Development Services | Fly Towards', 'Professional website development, custom websites, WordPress, landing pages and website redesign services from Fly Towards.', '/web-development'],
    '/whatsapp-api': ['WhatsApp Business API Solutions | Fly Towards', 'Automate WhatsApp conversations, campaigns and customer notifications with WhatsApp Business API solutions from Fly Towards.', '/whatsapp-api'],
    '/seo': ['SEO Services for Business Growth | Fly Towards', 'Improve your online visibility with search engine optimization services from Fly Towards Digital Innovation.', '/seo'],
    '/social-media-marketing': ['Social Media Marketing Services | Fly Towards', 'Promote your brand with social media marketing, paid campaigns, content and performance-focused digital marketing services from Fly Towards Digital Innovation.', '/social-media-marketing'],
    '/blog': ['Business Insights & Digital Strategy | Fly Towards', 'Read practical insights on business growth, software development, digital systems and online strategy from Fly Towards Digital Innovation.', '/blog/'],
    '/blog/how-to-grow-your-business-online': ['How to Grow Your Business Online: A Strategic Guide | Fly Towards', 'In today’s digital economy, growth is no longer defined by physical presence — it’s driven by online visibility, digital systems, and customer engagement.', '/blog/how-to-grow-your-business-online/', false, 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop'],
    '/case-studies': ['Software Development Case Studies | Fly Towards', 'Explore software and digital solution case studies from Fly Towards Digital Innovation.', '/case-studies'],
    '/services/custom-software-development': ['Custom Software Development Services in Tamil Nadu | FlyTowards', 'Custom software development services in Tamil Nadu. FlyTowards builds tailored business applications to automate workflows and support business growth.', '/services/custom-software-development'],
    '/services/enterprise-software-development': ['Enterprise Software Development in Tamil Nadu | FlyTowards', 'Enterprise software development services in Tamil Nadu. FlyTowards builds tailored business systems to connect departments, automate workflows and manage operations.', '/services/enterprise-software-development'],
    '/services/web-application-development': ['Web Application Development Services in Tamil Nadu | FlyTowards', 'Web application development services in Tamil Nadu. FlyTowards builds custom web apps, business portals and scalable digital platforms for your business.', '/services/web-application-development/'],
    '/services/mobile-app-development': ['Mobile App Development Services in Tamil Nadu | FlyTowards', 'Mobile app development services in Tamil Nadu. FlyTowards builds custom Android and business mobile applications tailored to your users and business needs.', '/services/mobile-app-development'],
    '/services/saas-development': ['SaaS Development Services in Tamil Nadu | FlyTowards', 'SaaS development services for businesses planning and building software products, cloud applications and subscription platforms.', '/services/saas-development'],
    '/services/crm-development': ['CRM Development Services in Tamil Nadu | FlyTowards', 'CRM development services in Tamil Nadu. FlyTowards builds custom CRM systems to manage leads, automate sales workflows and improve customer relationships.', '/services/crm-development'],
    '/services/erp-development': ['ERP Software Development Services in Tamil Nadu | FlyTowards', 'ERP software development services in Tamil Nadu. FlyTowards builds custom ERP systems to connect inventory, finance, purchasing and business operations.', '/services/erp-development'],
    '/services/api-development': ['API Development Services in Tamil Nadu | FlyTowards', 'API development services in Tamil Nadu. FlyTowards builds custom APIs and system integrations to connect business applications and automate data exchange.', '/services/api-development'],
    '/services/cloud-application-development': ['Cloud Application Development Services in Tamil Nadu | FlyTowards', 'Cloud application development services in Tamil Nadu. FlyTowards builds custom cloud apps, modernizes business software and supports scalable digital platforms.', '/services/cloud-application-development/'],
    '/services/ai-software-development': ['AI Software Development Services in Tamil Nadu | FlyTowards', 'AI software development services in Tamil Nadu. FlyTowards builds custom AI applications, intelligent automation and generative AI solutions for businesses.', '/services/ai-software-development'],
    '/services/business-process-automation': ['Business Process Automation Services in Tamil Nadu | FlyTowards', 'Business process automation services in Tamil Nadu. FlyTowards helps automate workflows, approvals, data processing and repetitive business tasks.', '/services/business-process-automation'],
    '/services/software-consulting': ['Software Consulting Services in Tamil Nadu | FlyTowards', 'Software consulting services in Tamil Nadu. FlyTowards helps businesses evaluate software, plan digital solutions and make informed technology decisions.', '/services/software-consulting'],
    '/services/software-modernization': ['Software Modernization Services in Tamil Nadu | FlyTowards', 'Software modernization services in Tamil Nadu. FlyTowards helps businesses upgrade legacy applications, improve functionality and modernize existing software.', '/services/software-modernization'],
    '/services/software-maintenance-support': ['Software Maintenance & Support Services in Tamil Nadu | FlyTowards', 'Software maintenance and support services in Tamil Nadu. FlyTowards helps businesses fix application issues, update software and maintain existing systems.', '/services/software-maintenance-support'],
    '/services/ui-ux-design': ['UI/UX Design Services in Tamil Nadu | FlyTowards', 'UI/UX design services in Tamil Nadu. FlyTowards designs intuitive websites, mobile apps and business software with user-focused interfaces and workflows.', '/services/ui-ux-design'],
    '/products': ['Business Software Products | Fly Towards', 'Explore business software products from Fly Towards, including billing, payroll, CRM and industry-focused solutions.', '/products'],
    '/fly-bill': ['FlyBill Billing Software | Fly Towards', 'Manage billing and business transactions with FlyBill software from Fly Towards Digital Innovation.', '/fly-bill'],
    '/products/billing-software': ['Billing Software for Businesses | Fly Towards', 'Explore billing software designed to help businesses manage invoices and everyday billing workflows.', '/products/billing-software'],
    '/payroll': ['Payroll Software | Fly Towards', 'Explore payroll software for managing employee pay and related business workflows.', '/payroll'],
    '/flyroll': ['FlyRoll Business Software | Fly Towards', 'Discover FlyRoll, a business software solution from Fly Towards Digital Innovation.', '/flyroll'],
    '/smart-crm': ['Smart CRM Software | Fly Towards', 'Manage customer relationships and sales workflows with Smart CRM from Fly Towards.', '/smart-crm'],
    '/products/crm-software': ['CRM Software for Businesses | Fly Towards', 'Explore customer relationship management software for organizing customer and sales workflows.', '/products/crm-software'],
    '/products/food-delivery-solution': ['Food Delivery Software Solution | Fly Towards', 'Explore software solutions for food delivery operations and order management from Fly Towards.', '/products/food-delivery-solution'],
    '/products/fix': ['FIX Business Solution | Fly Towards', 'Discover FIX, a digital business solution from Fly Towards Digital Innovation.', '/products/fix'],
    '/industries': ['Industry Software Solutions | Fly Towards', 'Explore custom software and digital solutions for businesses across multiple industries.', '/industries'],
    '/industries/manufacturing': ['Manufacturing Software Solutions | Fly Towards', 'Explore custom software for manufacturing operations, inventory, production workflows and business management.', '/industries/manufacturing'],
    '/industries/healthcare': ['Healthcare Software Solutions | Fly Towards', 'Explore healthcare software for administration, patient workflows and operational management.', '/industries/healthcare'],
    '/industries/education': ['Education Software Solutions | Fly Towards', 'Explore education software for institutions, student administration and learning operations.', '/industries/education'],
    '/industries/construction': ['Construction Software Solutions | Fly Towards', 'Explore custom construction software for project, workforce and materials management.', '/industries/construction'],
    '/industries/retail': ['Retail Software Solutions | Fly Towards', 'Explore retail software for billing, inventory, orders and customer management.', '/industries/retail'],
    '/industries/finance': ['Finance Software Solutions | Fly Towards', 'Explore budgeting, expense management and financial reporting software for businesses.', '/industries/finance'],
    '/industries/travel': ['Travel Management Software | Fly Towards', 'Explore travel booking, expense tracking and travel operations software for businesses.', '/industries/travel'],
    '/industries/hospitality': ['Hospitality Software Solutions | Fly Towards', 'Explore software for hospitality operations, guest services and business workflows.', '/industries/hospitality/'],
    '/industries/insurance': ['Insurance Software Solutions | Fly Towards', 'Explore insurance software for policy, customer and business process management.', '/industries/insurance/'],
    '/industries/government': ['Government Software Solutions | Fly Towards', 'Explore digital software solutions for public sector administration and service workflows.', '/industries/government/'],
    '/industries/logistics': ['Logistics Software Solutions | Fly Towards', 'Explore logistics software for shipment tracking, dispatch and operational workflows.', '/industries/logistics'],
    '/locations/tamilnadu': ['Software Development Company in Tamil Nadu | Fly Towards', 'Find custom software development, web and mobile applications and business automation services across Tamil Nadu.', '/locations/tamilnadu/'],
    '/locations/chennai': ['Software Development Company in Chennai | Fly Towards', 'Explore custom software, web and mobile app development and business automation services in Chennai.', '/locations/chennai/'],
    '/locations/sankarankovil': ['Software Development Company in Sankarankovil | Fly Towards', 'Explore software development, digital marketing and business technology services in Sankarankovil.', '/locations/sankarankovil/'],
    '/locations/tirunelveli': ['Software Development Company in Tirunelveli | Fly Towards', 'Explore custom software, web and mobile app development and business automation services in Tirunelveli.', '/locations/tirunelveli/'],
    '/careers': ['Careers at Fly Towards Digital Innovation', 'Explore career opportunities at Fly Towards Digital Innovation and grow your professional journey in software and digital technology.', '/careers'],
    '/internship': ['Internship Opportunities | Fly Towards', 'Explore internship opportunities at Fly Towards Digital Innovation and gain experience in software and digital technology.', '/internship'],
    '/gallery': ['Project Gallery | Fly Towards Digital Innovation', 'View the Fly Towards Digital Innovation gallery of projects, people and company activities.', '/gallery'],
    '/contact': ['Contact Fly Towards Digital Innovation', 'Contact Fly Towards Digital Innovation to discuss software development, digital services and business technology requirements.', '/contact'],
    '/privacy-policy': ['Privacy Policy | Fly Towards Digital Innovation', 'Read the privacy policy for the Fly Towards Digital Innovation website and services.', '/privacy-policy'],
    '/terms-and-conditions': ['Terms and Conditions | Fly Towards Digital Innovation', 'Read the terms and conditions for using the Fly Towards Digital Innovation website and services.', '/terms-and-conditions'],
    '/admin': ['Admin Login | Fly Towards Digital Innovation', 'Administrative sign-in page.', '/admin', true],
    '/admin/create-blog': ['Create Blog | Fly Towards Digital Innovation', 'Administrative blog publishing page.', '/admin/create-blog', true],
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
