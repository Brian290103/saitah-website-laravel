import { Head, usePage } from "@inertiajs/react";

import React from "react";

const MetaComponent = ({ title }) => {
    const { seo } = usePage().props;
    console.log(seo);
    return (
        <Head>
            <title>{seo.title}</title>
            <meta
                data-rh="true"
                property="og:site_name"
                content={seo.site_name}
            />
            <meta data-rh="true" property="og:type" content={seo.site_type} />
            <meta
                data-rh="true"
                property="article:published_time"
                content={seo.created_on}
            />
            <meta data-r="true" name="title" content={seo.title} />
            <meta data-rh="true" property="og:title" content={seo.title} />
            <meta data-rh="true" name="description" content={seo.description} />
            <meta data-rh="true" name="keywords" content={seo.keywords} />
            <meta
                data-rh="true"
                property="og:description"
                content={seo.description}
            />
            <meta data-rh="true" property="og:url" content={seo.url} />
            <meta data-rh="true" property="al:web:url" content={seo.url} />
            <meta data-rh="true" property="og:image" content={seo.image} />
            <meta
                data-rh="true"
                property="article:author"
                content="Brian Saitabau"
            />
            <meta data-rh="true" name="author" content="Brian Saitabau" />
            <meta
                data-rh="true"
                name="robots"
                content="index,follow,max-image-preview:large"
            />
            <meta data-rh="true" name="referrer" content="unsafe-url" />
            <link data-rh="true" rel="icon" href="/logo.png" />
            <link data-rh="true" rel="author" href="https://saitah.com" />
            <link data-rh="true" rel="canonical" href={seo.title} />
        </Head>
    );
};

export default MetaComponent;
