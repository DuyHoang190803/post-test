import { Alert } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { clearError } from '../../store/slices/postsSlice';

const ErrorAlert = ({ error }) => {
  const dispatch = useDispatch();

  if (!error) return null;

  return (
    <Alert 
      variant="danger" 
      dismissible 
      onClose={() => dispatch(clearError())}
      className="mb-3"
    >
      <Alert.Heading>Error!</Alert.Heading>
      <p>{error}</p>
    </Alert>
  );
};

export default ErrorAlert;