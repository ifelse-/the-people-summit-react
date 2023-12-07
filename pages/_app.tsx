import type { AppProps } from 'next/app';
import theme from '../theme/themeConfig';
import { ConfigProvider, App } from 'antd';
import { Provider } from '../context';

import 'swiper/css';
import 'swiper/css/navigation';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Provider>
      <ConfigProvider theme={theme}>
        <App>
          <Component {...pageProps} />
        </App>
      </ConfigProvider>
    </Provider>
  )
}

export default MyApp
