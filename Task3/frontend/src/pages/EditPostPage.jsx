import { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Breadcrumb, Alert, Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { fetchPostById } from '../store/slices/postsSlice';
import PostForm from '../components/posts/PostForm';
import ErrorAlert from '../components/ui/ErrorAlert';
import styles from './EditPostPage.module.css';

const EditPostPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector(state => state.posts);

  const [currentPost, setCurrentPost] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (id) {
      // First try to find in existing posts
      const existingPost = posts.find(post => post._id === id);
      if (existingPost) {
        setCurrentPost(existingPost);
      } else {
        // If not found in store, fetch from API
        dispatch(fetchPostById(id))
          .unwrap()
          .then((post) => {
            setCurrentPost(post);
          })
          .catch((error) => {
            console.error('Post not found:', error);
            setNotFound(true);
          });
      }
    }
  }, [id, dispatch, posts]);

  const handleSuccess = () => {
    setIsSubmitting(false);
    toast.success('Post updated successfully', {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
    });

    // Navigate back to home after a short delay
    setTimeout(() => {
      navigate('/');
    }, 1500);
  };

  const handleSubmitStart = () => {
    setIsSubmitting(true);
  };

  if (loading && !currentPost) {
    return (
      <div className={styles.loadingContainer}>
        <Container>
          <div className={styles.loadingContent}>
            <Spinner animation="border" variant="primary" />
            <h4>Loading post...</h4>
            <p>Please wait while we fetch the post details.</p>
          </div>
        </Container>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className={styles.notFoundContainer}>
        <Container>
          <div className={styles.notFoundContent}>
            <div className={styles.notFoundIcon}>😞</div>
            <h2>Post Not Found</h2>
            <p>The post you're trying to edit doesn't exist or may have been deleted.</p>
            <Button
              variant="primary"
              onClick={() => navigate('/')}
              className={styles.backHomeButton}
            >
              ← Back to Home
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <ErrorAlert message={error} />
        <div className="text-center mt-3">
          <Button variant="outline-primary" onClick={() => navigate('/')}>
            ← Back to Home
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <div className={styles.editPostPage}>
      <Container>
        {/* Breadcrumb Navigation */}
        <Breadcrumb className={styles.breadcrumb}>
          <Breadcrumb.Item
            onClick={() => navigate('/')}
            className={styles.breadcrumbItem}
          >
            🏠 Home
          </Breadcrumb.Item>
          <Breadcrumb.Item active className={styles.breadcrumbActive}>
            ✏️ Edit Post
          </Breadcrumb.Item>
        </Breadcrumb>


        {/* Main Form Section */}
        <Row className="justify-content-center">
          <Col lg={10} xl={8}>
            <div className={styles.formWrapper}>
              {currentPost ? (
                <PostForm
                  editPost={currentPost}
                  onSuccess={handleSuccess}
                  onSubmitStart={handleSubmitStart}
                />
              ) : (
                <div className={styles.formPlaceholder}>
                  <Spinner animation="border" variant="primary" />
                  <p>Loading post data...</p>
                </div>
              )}
            </div>
          </Col>
        </Row>

        {/* Guidelines Section */}
        <div className={styles.guidelinesSection}>
          <Row>
            <Col md={6}>
              <div className={styles.guidelineCard}>
                <h6 className={styles.guidelineTitle}>🔄 What's Changed?</h6>
                <ul className={styles.guidelineList}>
                  <li>Review your title for clarity and engagement</li>
                  <li>Update content with new information or improvements</li>
                </ul>
              </div>
            </Col>
            <Col md={6}>
              <div className={styles.guidelineCard}>
                <h6 className={styles.guidelineTitle}>✅ Best Practices</h6>
                <ul className={styles.guidelineList}>
                  <li>Keep changes meaningful and valuable</li>
                  <li>Maintain consistency with your original message</li>
                  <li>Update outdated information or links</li>
                  <li>Proofread for grammar and spelling</li>
                </ul>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
};

export default EditPostPage;