import styles from './ChatGPTSkin.module.css';

type ChatGPTSkinProps = {
  showReader: boolean;
  onToggleReader: () => void;
};

export default function ChatGPTSkin({ showReader, onToggleReader }: ChatGPTSkinProps) {
  return (
    <div className={styles['skin']}>
      <aside className={styles['sidebar']} aria-label='Chat history'>
        <div className={styles['brand']}>
          ChatGPT <span>v</span>
        </div>
        <div className={styles['newChat']}>
          + &nbsp; <span>New chat</span>
        </div>
        <div className={styles['search']}>/ &nbsp; Search chats</div>
        <div className={styles['section']}>Today</div>
        <div className={styles['selected']}>PostgreSQL installation guide</div>
        <div className={styles['history']}>Configure a reverse proxy</div>
        <div className={styles['history']}>Docker Compose basics</div>
        <div className={styles['section']}>Previous 7 days</div>
        <div className={styles['history']}>SQLite backup strategy</div>
        <div className={styles['profile']}>S &nbsp; Settings and help</div>
      </aside>
      <div className={styles['content']}>
        <header className={styles['header']}>
          <span>
            ChatGPT <span className={styles['model']}>v</span>
          </span>
          <button type='button' className={styles['readerToggle']} onClick={onToggleReader}>
            {showReader ? 'Hide book' : 'Show book'}
          </button>
        </header>
        {!showReader && (
          <main className={styles['conversation']}>
            <div className={styles['question']}>How do I install PostgreSQL on Ubuntu?</div>
            <article className={styles['answer']}>
              <div className={styles['mark']}>*</div>
              <div>
                <p>
                  Install PostgreSQL from the Ubuntu package repository, then check that the service
                  is running.
                </p>
                <pre>
                  {'sudo apt update\nsudo apt install postgresql\nsudo systemctl status postgresql'}
                </pre>
                <p>
                  For local development, create a dedicated role and database instead of using the
                  default superuser.
                </p>
              </div>
            </article>
          </main>
        )}
        <div className={styles['composer']} aria-hidden='true'>
          Ask anything <span>+ &nbsp; o &nbsp; &gt;</span>
        </div>
        <small className={styles['disclaimer']}>
          ChatGPT can make mistakes. Check important info.
        </small>
      </div>
    </div>
  );
}
