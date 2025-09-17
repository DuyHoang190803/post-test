import { Card, Badge, Button, Row, Col } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { deletePost } from '../../store/slices/postsSlice';
import { toast } from 'react-toastify';
import styles from './PostCard.module.css';

const PostCard = ({ post, onEdit, onView }) => {
  const dispatch = useDispatch();

  // Early return if post is not provided
  if (!post) {
    return (
      <Card className={`mb-3 h-100 ${styles.postCard}`}>
        <Card.Body>
          <Card.Text>Post data not available</Card.Text>
        </Card.Body>
      </Card>
    );
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await dispatch(deletePost(post._id)).unwrap();
        toast.success('Post deleted successfully');
      } catch (error) {
        toast.error('Failed to delete post');
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card className={`mb-3 h-100 ${styles.postCard}`}>
      <Card.Body>
        <Card.Title className={`text-truncate ${styles.postTitle}`}>
          {post.title || 'Untitled Post'}
        </Card.Title>
        <Card.Text className={`text-muted small ${styles.postMeta}`}>
          {post.createdAt && (
            <>
              Created: {formatDate(post.createdAt)}
              {post.updatedAt && post.updatedAt !== post.createdAt && (
                <span> • Updated: {formatDate(post.updatedAt)}</span>
              )}
            </>
          )}
        </Card.Text>
        <Card.Text className={styles.postContent}>
          {post.body && post.body.length > 150 
            ? `${post.body.substring(0, 150)}...` 
            : post.body || 'No content available'
          }
        </Card.Text>
      </Card.Body>
      
      <Card.Footer className="bg-transparent">
        <Row>
          <Col>
            {onView && (
              <Button 
                variant="outline-primary" 
                size="sm" 
                onClick={() => onView(post._id)}
                className={`me-2 ${styles.actionBtn}`}
              >
                View
              </Button>
            )}
            {onEdit && (
              <Button 
                variant="outline-warning" 
                size="sm" 
                onClick={() => onEdit(post._id)}
                className={`me-2 ${styles.actionBtn}`}
              >
                Edit
              </Button>
            )}
            {post._id && (
              <Button 
                variant="outline-danger" 
                size="sm" 
                onClick={handleDelete}
                className={styles.actionBtn}
              >
                Delete
              </Button>
            )}
          </Col>
        </Row>
      </Card.Footer>
    </Card>
  );
};

export default PostCard;