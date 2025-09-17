import { useEffect, useState } from 'react';
import { Row, Col, Container, Modal } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchPosts } from '../../store/slices/postsSlice';
import PostCard from './PostCard';
import PostDetailPage from '../../pages/PostDetailPage';
import Loading from '../ui/Loading';
import ErrorAlert from '../ui/ErrorAlert';
import PaginationComponent from '../ui/ReactPaginate';
import styles from './PostList.module.css';

const PostList = ({ 
  searchQuery = '', 
  currentPage = 1, 
  postsPerPage = 6,
  onPageChange = () => {},
  showPagination = true 
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { posts, loading, error } = useSelector(state => state.posts);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleViewPost = (postId) => {
    const post = posts.find(p => p._id === postId);
    if (post) {
      setSelectedPost(post);
      setShowModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedPost(null);
  };

  const handleEditPost = (postId) => {
    navigate(`/edit/${postId}`);
  };

  // Filter posts based on search
  const filteredPosts = posts.filter(post => {
    const matchesSearch = !searchQuery || 
      (post.title && post.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (post.body && post.body.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesSearch;
  });

  // Pagination logic
  const totalPosts = filteredPosts.length;
  const totalPages = Math.ceil(totalPosts / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, endIndex);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorAlert message={error} />;
  }

  if (filteredPosts.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyContent}>
          <div className={styles.emptyIcon}>📝</div>
          <h4 className={styles.emptyTitle}>
            {searchQuery ? 'No posts match your search' : 'No posts yet'}
          </h4>
          <p className={styles.emptyText}>
            {searchQuery 
              ? 'Try adjusting your search criteria or browse all posts.'
              : 'Be the first to create a post and share your thoughts!'
            }
          </p>
        </div>
      </div>
    );
  }

  return (
    <Container fluid className={styles.postListContainer}>
      {/* Results summary */}
      <div className={styles.resultsHeader}>
        <span className={styles.resultsCount}>
          {totalPosts === 1 ? '1 post' : `${totalPosts} posts`}
          {searchQuery && ' found'}
        </span>
      </div>

      {/* Posts grid */}
      <Row className={styles.postsGrid}>
        {currentPosts.map((post) => (
          <Col 
            key={post._id} 
            xs={12} 
            sm={6} 
            md={6} 
            lg={4} 
            xl={4}
            className={styles.postColumn}
          >
            <PostCard 
              post={post} 
              onView={handleViewPost}
              onEdit={handleEditPost}
            />
          </Col>
        ))}
      </Row>

      {/* Pagination */}
      {showPagination && totalPages > 1 && (
        <PaginationComponent
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
          showInfo={true}
          totalItems={totalPosts}
          itemsPerPage={postsPerPage}
        />
      )}

      {/* Post Detail Modal */}
      <Modal 
        show={showModal} 
        onHide={handleCloseModal}
        size="lg"
        className={styles.postDetailModal}
      >
        <Modal.Body style={{ padding: 0 }}>
          <PostDetailPage 
            post={selectedPost}
            onClose={handleCloseModal}
            onEdit={(post) => {
              handleCloseModal();
              navigate(`/edit/${post._id}`);
            }}
          />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default PostList;