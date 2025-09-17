import { useState, useEffect } from 'react';
import { Form, Row, Col, InputGroup, Button } from 'react-bootstrap';
import styles from './SearchFilter.module.css';

const SearchFilter = ({ 
  onSearchChange = () => {},
  searchQuery = ''
}) => {
  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearchChange(localSearch.trim());
  };

  const handleClearFilters = () => {
    setLocalSearch('');
    onSearchChange('');
  };

  return (
    <div className={styles.searchContainer}>
      <Form onSubmit={handleSearchSubmit} className={styles.searchForm}>
        <div className={styles.searchWrapper}>
          <InputGroup className={styles.inputGroup}>
            <Form.Control
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search by title or content..."
              className={styles.searchInput}
            />
            <Button
              variant="primary"
              type="submit"
              className={styles.searchBtn}
            >
              Search
            </Button>
            {localSearch && (
              <Button
                variant="outline-secondary"
                onClick={handleClearFilters}
                className={styles.clearBtn}
              >
                Clear
              </Button>
            )}
          </InputGroup>
        </div>
      </Form>
    </div>
  );
};

export default SearchFilter;