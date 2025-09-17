import { useState, useEffect } from 'react';
import { Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { createPost, updatePost } from '../../store/slices/postsSlice';
import { UI_CONSTANTS } from '../../constants/index.js';
import styles from './PostForm.module.css';


const PostForm = ({ editPost = null, onSuccess = null }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.posts);

  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (editPost) {
      setFormData({
        title: editPost.title || '',
        content: editPost.body || ''
      });
    }
  }, [editPost]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters long';
    } else if (formData.title.trim().length > UI_CONSTANTS.MAX_TITLE_LENGTH) {
      newErrors.title = `Title must not exceed ${UI_CONSTANTS.MAX_TITLE_LENGTH} characters`;
    }
    
    // Content validation
    if (!formData.content.trim()) {
      newErrors.content = 'Content is required';
    } else if (formData.content.trim().length < 10) {
      newErrors.content = 'Content must be at least 10 characters long';
    } else if (formData.content.trim().length > 2000) {
      newErrors.content = 'Content must not exceed 2000 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Validate form
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    setErrors({});
    
    const postData = {
      title: formData.title.trim(),
      body: formData.content.trim(),
      userId: 1
    };

    try {
      if (editPost) {
        await dispatch(updatePost({ id: editPost._id, postData })).unwrap();
      } else {
        await dispatch(createPost(postData)).unwrap();
      }
      
      // Reset form if creating new post
      if (!editPost) {
        setFormData({
          title: '',
          content: ''
        });
        setSubmitted(false);
        setErrors({});
      }
      
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Error submitting post:', error);
      // If it's a validation error from backend, show it
      if (error.message && error.message.includes('characters long')) {
        setErrors({ content: error.message });
      }
    }
  };

  return (
    <div className={styles.formContainer}>
      <h3 className={styles.formTitle}>
        {editPost ? 'Edit Post' : 'Create New Post'}
      </h3>
      
      {Object.keys(errors).length > 0 && (
        <Alert variant="danger" className="mb-3">
          <Alert.Heading>Please fix the following errors:</Alert.Heading>
          <ul className="mb-0">
            {Object.values(errors).map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </Alert>
      )}

      <Form onSubmit={handleSubmit} className={styles.postForm}>
        <Row>
          <Col md={12}>
            <Form.Group className="mb-3">
              <Form.Label className={styles.label}>Title *</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter post title..."
                required
                maxLength={100}
                className={`${styles.input} ${errors.title ? 'is-invalid' : ''}`}
              />
              <div className="d-flex justify-content-between align-items-center mt-1">
                <div>
                  {errors.title && (
                    <div className="text-danger small">
                      {errors.title}
                    </div>
                  )}
                </div>
                <small className={`${styles.characterCounter} ${formData.title.length > 90 ? styles.warning : ''} ${formData.title.length >= 100 ? styles.danger : ''}`}>
                  {formData.title.length}/100 characters
                </small>
              </div>
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label className={styles.label}>Content *</Form.Label>
          <Form.Control
            as="textarea"
            rows={6}
            name="content"
            value={formData.content}
            onChange={handleInputChange}
            placeholder="Write your post content here..."
            required
            maxLength={2000}
            className={`${styles.textarea} ${errors.content ? 'is-invalid' : ''}`}
          />
          <div className="d-flex justify-content-between align-items-center mt-1">
            <div>
              {errors.content && (
                <div className="text-danger small">
                  {errors.content}
                </div>
              )}
            </div>
            <small className={`${styles.characterCounter} ${formData.content.length > 1800 ? styles.warning : ''} ${formData.content.length >= 2000 ? styles.danger : ''}`}>
              {formData.content.length}/2000 characters
            </small>
          </div>
        </Form.Group>

        <div className={styles.submitSection}>
          <Button
            type="submit"
            variant={editPost ? "warning" : "primary"}
            disabled={loading || !formData.title.trim() || !formData.content.trim()}
            className={styles.submitBtn}
          >
            {loading ? 'Saving...' : (editPost ? 'Update Post' : 'Create Post')}
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default PostForm;