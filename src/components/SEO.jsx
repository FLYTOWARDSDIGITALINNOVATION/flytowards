import { Helmet } from 'react-helmet-async';

const SITE = 'https://flytowardsdigitalinnovation.com';
const SITE_TITLE = 'Custom Software Development Company | Fly Towards';
const SITE_DESCRIPTION = 'Build business-focused software with Fly Towards Digital Innovation. Explore custom software, enterprise solutions, SaaS and application development.';
const SEO = ({
    title,
    description,
    canonical,
    image,
    noindex = false,
}) => {
    const socialImage = `${SITE}/logo.webp`;

    return (
        <Helmet>
            <title>{SITE_TITLE}</title>
            <meta name="description" content={SITE_DESCRIPTION} />
            <meta name="robots" content={noindex ? "noindex, follow" : "index, follow"} />
            {canonical && <link rel="canonical" href={canonical} />}

            <meta property="og:title" content={SITE_TITLE} />
            <meta property="og:description" content={SITE_DESCRIPTION} />
            {canonical && <meta property="og:url" content={canonical} />}
            <meta property="og:type" content="website" />
            <meta property="og:image" content={socialImage} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={SITE_TITLE} />
            <meta name="twitter:description" content={SITE_DESCRIPTION} />
            <meta name="twitter:image" content={socialImage} />
        </Helmet>
    );
};

export default SEO;

