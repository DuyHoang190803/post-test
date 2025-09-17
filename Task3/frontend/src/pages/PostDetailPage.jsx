import { useEffect, useState } from 'react';
import { Container, Card, Button, Row, Col, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { deletePost } from '../store/slices/postsSlice';
import { toast } from 'react-toastify';
import styles from './PostDetailPage.module.css';

const PostDetailPage = ({ post, onClose, onEdit }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.posts);

  if (!post) {
    return (
      <Container>
        <div className="text-center mt-5">
          <h3>Post not found</h3>
          <Button variant="primary" onClick={() => navigate('/')}>
            Back to Home
          </Button>
        </div>
      </Container>
    );
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await dispatch(deletePost(post._id)).unwrap();
        toast.success('Post deleted successfully');
        if (onClose) onClose();
        navigate('/');
      } catch (error) {
        toast.error('Failed to delete post');
      }
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(post);
    } else {
      navigate(`/edit/${post._id}`);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Container className={styles.detailContainer}>
      <div className={styles.detailHeader}>
        <Button 
          variant="outline-secondary" 
          onClick={onClose || (() => navigate('/'))}
          className={styles.backButton}
        >
          ← Back
        </Button>
      </div>

      <Card className={styles.postDetailCard}>
        <Card.Header className={styles.postHeader}>
          <h1 className={styles.postTitle}>{post.title}</h1>
          <div className={styles.postMeta}>
            <small className="text-muted">
              Created: {formatDate(post.createdAt)}
              {post.updatedAt && post.updatedAt !== post.createdAt && (
                <span className="ms-2">
                  • Updated: {formatDate(post.updatedAt)}
                </span>
              )}
            </small>
          </div>
        </Card.Header>

        <Card.Body className={styles.postBody}>
          <div className={styles.postContent}>
            {post.body ? (
              <div style={{ whiteSpace: 'pre-wrap' }}>
                {post.body}
              </div>
            ) : (
              <em className="text-muted">No content available</em>
            )}
          </div>
        </Card.Body>

        <Card.Footer className={styles.postFooter}>
          <Row>
            <Col>
              <div className={styles.actionButtons}>
                <Button
                  variant="warning"
                  onClick={handleEdit}
                  className={styles.editButton}
                >
                  Edit Post
                </Button>
                <Button
                  variant="danger"
                  onClick={handleDelete}
                  disabled={loading}
                  className={styles.deleteButton}
                >
                  {loading ? 'Deleting...' : 'Delete Post'}
                </Button>
              </div>
            </Col>
          </Row>
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default PostDetailPage;