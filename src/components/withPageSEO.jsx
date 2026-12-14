import SEO from './SEO';

const SITE = 'https://flytowardsdigitalinnovation.com';
const DESCRIPTION = 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.';

const routeByPage = {
    AdminCreateBlog: '/admin/create-blog', AdminLogin: '/admin', Apply: '/apply', BillingSoftware: '/products/billing-software', Careers: '/careers', CaseStudies: '/case-studies',
    Chennai: '/locations/chennai', Construction: '/industries/construction', CRMSoftware: '/products/crm-software',
    DigitalMarketing: '/social-media-marketing', Education: '/industries/education', Finance: '/industries/finance',
    FixProduct: '/products/fix', FlyBill: '/fly-bill', FlyPayroll: '/payroll', FlyrollProduct: '/flyroll',
    FoodDeliverySolution: '/products/food-delivery-solution', Gallery: '/gallery', Government: '/industries/government',
    Healthcare: '/industries/healthcare', Hospitality: '/industries/hospitality', Industries: '/industries',
    Insurance: '/industries/insurance', Internship: '/internship', Logistics: '/industries/logistics',
    Manufacturing: '/industries/manufacturing', PrivacyPolicy: '/privacy-policy', Products: '/products',
    Retail: '/industries/retail', Sankarankovil: '/locations/sankarankovil', SmartCRM: '/smart-crm',
    TamilNadu: '/locations/tamilnadu', TermsAndConditions: '/terms-and-conditions', Tirunelveli: '/locations/tirunelveli',
    Travel: '/industries/travel', WebAppDev: '/services/web-application-development',
};

const SOCIAL_IMAGE = `${SITE}/logo.webp`;

const titleFor = (name) => name.replace(/([a-z])([A-Z])/g, '$1 $2') + ' | Fly Towards Digital Innovation';

export default function withPageSEO(Page, name) {
    const canonicalPath = routeByPage[name] || `/${name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}`;
    function PageWithSEO(props) {
        return <>
            <SEO title={titleFor(name)} description={DESCRIPTION} canonical={`${SITE}${canonicalPath}`} image={SOCIAL_IMAGE} noindex={name.startsWith('Admin')} />
            <Page {...props} />
        </>;
    }
    PageWithSEO.displayName = `withPageSEO(${name})`;
    return PageWithSEO;
}
