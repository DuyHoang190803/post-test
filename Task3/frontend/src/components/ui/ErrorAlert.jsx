import { Alert, Button } from 'react-bootstrap';
import styles from './ErrorAlert.module.css';

const ErrorAlert = ({ 
  message = 'An error occurred', 
  variant = 'danger', 
  onRetry = null,
  onDismiss = null,
  showDismiss = true 
}) => {
  return (
    <Alert 
      variant={variant} 
      className={styles.errorAlert}
      dismissible={showDismiss && onDismiss}
      onClose={onDismiss}
    >
      <div className={styles.alertContent}>
        <div className={styles.alertIcon}>
          {variant === 'danger' && '⚠️'}
          {variant === 'warning' && '⚡'}
          {variant === 'info' && 'ℹ️'}
        </div>
        <div className={styles.alertMessage}>
          <strong>
            {variant === 'danger' && 'Error: '}
            {variant === 'warning' && 'Warning: '}
            {variant === 'info' && 'Info: '}
          </strong>
          {message}
        </div>
      </div>
      
      {onRetry && (
        <div className={styles.alertActions}>
          <Button 
            variant="outline-secondary" 
            size="sm" 
            onClick={onRetry}
            className={styles.retryButton}
          >
            🔄 Try Again
          </Button>
        </div>
      )}
    </Alert>
  );
};

export default ErrorAlert;