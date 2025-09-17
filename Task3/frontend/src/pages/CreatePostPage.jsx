import { Container, Row, Col, Button, Breadcrumb } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'react-toastify';
import PostForm from '../components/posts/PostForm';
import styles from './CreatePostPage.module.css';

const CreatePostPage = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSuccess = () => {
    setIsSubmitting(false);
    toast.success('Post created successfully', {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
    });
    
    // Navigate to home page after a short delay
    setTimeout(() => {
      navigate('/');
    }, 1500);
  };

  const handleSubmitStart = () => {
    setIsSubmitting(true);
  };

  return (
    <div className={styles.createPostPage}>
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
            ✍️ Create Post
          </Breadcrumb.Item>
        </Breadcrumb>

        {/* Header Section */}
        {/* <div className={styles.pageHeader}>
          <Row className="align-items-center">
            <Col lg={8}>
              <h1 className={styles.pageTitle}>
                <span className={styles.titleIcon}>✍️</span>
                Create New Post
              </h1>
              <p className={styles.pageSubtitle}>
                Share your thoughts, stories, and ideas with the community. 
                Make your voice heard and inspire others with your creativity.
              </p>
            </Col>
            <Col lg={4} className="text-lg-end">
              <div className={styles.headerActions}>
                <Button
                  variant="outline-secondary"
                  onClick={() => navigate('/')}
                  className={styles.backButton}
                  disabled={isSubmitting}
                >
                  ← Back to Home
                </Button>
              </div>
            </Col>
          </Row>
        </div> */}

        {/* Tips Section */}
        <div className={styles.tipsSection}>
          <h5 className={styles.tipsTitle}>💡 Writing Tips</h5>
          <Row>
            <Col md={6}>
              <div className={styles.tip}>
                <div className={styles.tipIcon}>🎯</div>
                <div>
                  <strong>Be Clear & Concise</strong>
                  <p>Write a compelling title that captures your main idea</p>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className={styles.tip}>
                <div className={styles.tipIcon}>📝</div>
                <div>
                  <strong>Tell Your Story</strong>
                  <p>Write engaging content that provides value to readers</p>
                </div>
              </div>
            </Col>
          </Row>
        </div>

        {/* Main Form Section */}
        <Row className="justify-content-center">
          <Col lg={10} xl={8}>
            <div className={styles.formWrapper}>
              <PostForm 
                onSuccess={handleSuccess}
                onSubmitStart={handleSubmitStart}
              />
            </div>
          </Col>
        </Row>

        {/* Additional Info */}
        <div className={styles.infoSection}>
          <Row>
            <Col md={6}>
              <div className={styles.infoCard}>
                <h6 className={styles.infoTitle}>📚 Content Guidelines</h6>
                <ul className={styles.infoList}>
                  <li>Keep content respectful and appropriate</li>
                  <li>Use proper grammar and spelling</li>
                  <li>Provide original, valuable content</li>
                </ul>
              </div>
            </Col>
            <Col md={6}>
              <div className={styles.infoCard}>
                <h6 className={styles.infoTitle}>🚀 Getting Started</h6>
                <ul className={styles.infoList}>
                  <li>Write a catchy, descriptive title</li>
                  <li>Craft engaging, well-structured content</li>
                  <li>Use proper formatting and structure</li>
                </ul>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
};

export default CreatePostPage;