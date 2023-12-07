import Head from 'next/head';
import LandingHeader from '../../containers/header';
import LandingFooter from '../../containers/footer'
import SideChangeText from '../SideChangeText';
import { NextPage } from 'next';
import Script from 'next/script';

interface Props {
  children?: any,
  title?: string;
  description?: string;
  image?: string;
  canonical?: string
}

// const origin = (typeof window === 'undefined') ? '' : window.location.origin;

const Layout: NextPage<Props> = ({ children, title, description, image, canonical }) => {
  let imageFix = image
  try{
    if(image){
      imageFix = image.replace(/&amp;/g, '&')
    }
  }catch(er){
    console.log("/////////error:", er)
  }

  return (
      <>
        <Head>

            <title>{`${ title }` || 'Hacking HR'}</title>
            <meta name="description" content={ description || 'We are a community of business and HR leaders, HR practitioners, technologists, entrepreneurs, consultants.' } />

            {/*<!-- Google / Search Engine Tags -->*/}
            <meta itemProp="name" content={`Hacking HR | ${ title }` || 'Hacking HR'} />
            <meta itemProp="description" content={description || 'We are a community of business and HR leaders, HR practitioners, technologists, entrepreneurs, consultants.'} />
            <meta itemProp="image" content={imageFix || ''} />

             {/*<!-- Facebook Meta Tags -->*/}
            <meta property="og:title" content={`Hacking HR | ${ title }` || 'Hacking HR'} />
            <meta property="og:description" content={description || 'We are a community of business and HR leaders, HR practitioners, technologists, entrepreneurs, consultants.'} />
            <meta property="og:image" content={imageFix || ''} />
            <meta property="og:url" content={`Hacking HR | ${ title }` || 'Hacking HR'} />
            <meta property="og:type" content="website" />

            <meta property="twitter:title" content={`Hacking HR | ${ title }` || 'Hacking HR'} />
            <meta property="twitter:description" content={description || 'We are a community of business and HR leaders, HR practitioners, technologists, entrepreneurs, consultants.'} />
            <meta property="twitter:image" content={imageFix || ''} />
            <meta property="twitter:card" content="summary_large_image" />

             {/*<!-- Twitter Meta Tags -->*/}
            <meta name="twitter:title" content={`Hacking HR | ${ title }` || 'Hacking HR'} />
            <meta name="twitter:description" content={description || 'We are a community of business and HR leaders, HR practitioners, technologists, entrepreneurs, consultants.'} />
            <meta name="twitter:image" content={imageFix || ''} />
            <meta name="twitter:card" content="summary_large_image" />
            <link rel="canonical" href={canonical || ''} />
            
        </Head>
        <SideChangeText>
          <main>
            <LandingHeader/>
            {children}
            <LandingFooter/>
          </main> 
        </SideChangeText>
        <Script type="text/javascript" src="https://app.secureprivacy.ai/script/6514478c2b1db07cf53dc7d0.js"/>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-2BF362BTG2"></Script>
        <Script id="google-tag">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-2BF362BTG2');`}
        </Script>
      </>
  )
};

export default Layout
