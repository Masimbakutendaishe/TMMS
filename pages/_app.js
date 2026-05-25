import '../styles/globals.css';
import Layout from '../comps/Layout';
import { Provider } from 'react-redux';
import store from '../redux/store';
import Head from 'next/head';

function MyApp({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <Head>
        <title>TMMS Group - The Pinnacle</title>
        <link rel="icon" href="/TMMSlogo.png" />
      </Head>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </Provider>
  );
}

export default MyApp;
