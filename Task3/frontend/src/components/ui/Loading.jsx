import { Spinner, Container } from 'react-bootstrap';
import styles from './Loading.module.css';

const Loading = ({ 
  message = 'Loading...', 
  size = 'lg',
  variant = 'primary',
  fullScreen = false,
  inline = false 
}) => {
  const content = (
    <div className={`${styles.loadingContent} ${inline ? styles.inline : ''}`}>
      <Spinner 
        animation="border" 
        variant={variant} 
        size={size}
        className={styles.spinner}
      />
      <div className={styles.loadingText}>
        <h5 className={styles.loadingTitle}>{message}</h5>
        <p className={styles.loadingSubtext}>Please wait a moment...</p>
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className={styles.fullScreenLoader}>
        <Container>
          {content}
        </Container>
      </div>
    );
  }

  if (inline) {
    return content;
  }

  return (
    <div className={styles.loadingContainer}>
      {content}
    </div>
  );
};

export default Loading;