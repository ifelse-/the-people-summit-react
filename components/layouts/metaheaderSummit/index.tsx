import Head from 'next/head';
import LandingHeader from '../../containers/headerSummit';
import LandingFooter from '../../containers/footerSummit'
import SideChangeText from '../SideChangeText';
import { useRouter } from 'next/router';
import { GoogleFonts } from 'next-google-fonts';
import { NextPage } from 'next';
import Image from "next/image";
import Script from 'next/script';

interface Props {
  children?: any,
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  imageFor?: string;
}

// const origin = (typeof window === 'undefined') ? '' : window.location.origin;

const Layout: NextPage<Props> = ({ children, image, canonical, imageFor }) => {

  let imageFix = image
  const router = useRouter();
  try{
    if(image){
      imageFix = image.replace(/&amp;/g, '&')
    }
  }catch(er){
    console.log("/////////error:", er)
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Web Page',
    name: 'The People Summit',
    image: imageFor,
    thumbnailUrl:[imageFor || ''],
  }

  return (
      <>
        <Head>
            <title>{'The People Summit'}</title>
            <meta name="robots" content="index,follow"></meta>
            <meta name="googlebot" content="index,follow" />
            <meta name="description" content={ 'At the intersection of culture, business, and technology' } />

            {/*<!-- Google / Search Engine Tags -->*/}
            <meta itemProp="name" content={'The People Summit'} />
            <meta itemProp="description" content={'At the intersection of culture, business, and technology'} />
            <meta itemProp="image" content={imageFix || ''} />

             {/*<!-- Facebook Meta Tags -->*/}
            <meta property="og:title" content={'The People Summit'} />
            <meta property="og:description" content={'At the intersection of culture, business, and technology'} />
            <meta name="image" property="og:image" content={imageFix || ''} />
            <meta property="og:url" content={canonical || `${process.env.NEXT_PUBLIC_BASE_URL}${router.asPath}`} />
            <meta property="og:type" content="website" />

            <meta property="twitter:title" content={'The People Summit'} />
            <meta property="twitter:description" content={'At the intersection of culture, business, and technology'} />
            <meta property="twitter:image" content={imageFix || ''} />
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={canonical || `${process.env.NEXT_PUBLIC_BASE_URL}${router.asPath}`} />

             {/*<!-- Twitter Meta Tags -->*/}
            <meta name="twitter:title" content={'The People Summit'} />
            <meta name="twitter:description" content={'At the intersection of culture, business, and technology'} />
            <meta name="twitter:image" content={imageFix || ''} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={canonical || `${process.env.NEXT_PUBLIC_BASE_URL}${router.asPath}`} />
            <link rel="canonical" href={canonical || `${process.env.NEXT_PUBLIC_BASE_URL}${router.asPath}`} />
            <link rel="preconnect" href="https://fonts.gstatic.com" />
            <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,800;1,200;1,300;1,400;1,500;1,600;1,700;1,800&display=swap" rel="stylesheet" />
        </Head>
          <main>
          <div style={{position:'absolute',left:'-400%',width:'755px',height:'305px',maxWidth:'1400px'}}>
            {imageFor && <Image 
              // fill={true} 
              alt="thumbnail" 
              // layout="responsive"
              width={755}
              height={305}
              style={{backgroundColor: 'transparent', objectFit: 'cover', display: 'inline-block', minHeight:'1px', minWidth: '1px'}} 
              src={imageFor || ''} 
            />}
          </div>
          <LandingHeader/>
            <GoogleFonts href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,800;1,200;1,300;1,400;1,500;1,600;1,700;1,800&display=swap" />
            {children}
          <LandingFooter/>
        </main> 
        <Script charSet="utf-8" type="text/javascript" src="//js.hsforms.net/forms/embed/v2.js"></Script>
        <section>
          <script
            type="application/ld+json"
            id="thumbnail-tag"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        </section>
      </>
  )
};

export default Layout
