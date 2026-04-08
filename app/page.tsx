import Head from 'next/head';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Your Name - Portfolio</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Your Name</h1>
        <p className={styles.description}>Computer Science Student</p>

        <div className={styles.grid}>
          <div className={styles.card}>
            <h2>About Me</h2>
            <p>
              I am a computer science student passionate about technology and innovation. I enjoy coding, problem-solving, and exploring new technologies.
            </p>
          </div>

          <div className={styles.card}>
            <h2>Skills</h2>
            <ul>
              <li>JavaScript</li>
              <li>Python</li>
              <li>React</li>
              <li>Node.js</li>
              <li>Next.js</li>
              <li>C++</li>
            </ul>
          </div>

          <div className={styles.card}>
            <h2>Projects</h2>
            <ul>
              <li>Project 1</li>
              <li>Project 2</li>
              <li>Project 3</li>
            </ul>
          </div>

          <div className={styles.card}>
            <h2>Contact</h2>
            <p>Email: your.email@example.com</p>
            <p>LinkedIn: <a href="https://linkedin.com/in/your-profile">linkedin.com/in/your-profile</a></p>
            <p>GitHub: <a href="https://github.com/your-username">github.com/your-username</a></p>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
          Powered by <img src="/vercel.svg" alt="Vercel Logo" />
        </a>
      </footer>
    </div>
  );
}