
import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function BuilderDemo() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Builder Demo</title>
        <meta name="description" content="This is the builder demo page" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1>Welcome to the Builder Demo Page</h1>
      </main>
    </div>
  );
}