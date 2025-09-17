import { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import PostList from '../components/posts/PostList';
import SearchFilter from '../components/ui/SearchFilter';
import styles from './HomePage.module.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 9; // 3 posts per row, 3 rows = 9 posts per page

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles.homePage}>
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <Container>
          <h1 className={styles.heroTitle}>
            Welcome to <span className={styles.brandText}>BlogHub</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Discover amazing stories, share your thoughts, and connect with a community of writers and readers.
          </p>
          <div className={styles.heroActions}>
            <Button
              variant="primary"
              onClick={() => navigate('/create')}
              className={styles.ctaButton}
            >
              Write Your Story
            </Button>
          
          </div>
        </Container>
      </div>

      {/* Search and Filter Section */}
      <Container>
        <div className={styles.searchSection}>
          <SearchFilter
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            />
        </div>

        {/* Posts Section */}
        <div className={styles.postsSection}>
          {/* <h2 className={styles.sectionTitle}>
            {searchQuery ? 'Search Results' : 'Latest Posts'}
          </h2> */}
          <PostList
            searchQuery={searchQuery}
            currentPage={currentPage}
            postsPerPage={postsPerPage}
            onPageChange={handlePageChange}
            showPagination={true}
          />
        </div>
      </Container>
    </div>
  );
};

export default HomePage;