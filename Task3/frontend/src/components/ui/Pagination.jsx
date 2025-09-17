import { Pagination as BootstrapPagination, Row, Col } from 'react-bootstrap';
import styles from './Pagination.module.css';

const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  showInfo = false,
  totalItems = 0,
  itemsPerPage = 10
}) => {
  const renderPaginationItems = () => {
    const items = [];
    const maxVisible = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);
    
    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    // First page
    if (startPage > 1) {
      items.push(
        <BootstrapPagination.Item
          key={1}
          onClick={() => onPageChange(1)}
          active={currentPage === 1}
          className={styles.pageItem}
        >
          1
        </BootstrapPagination.Item>
      );
      
      if (startPage > 2) {
        items.push(
          <BootstrapPagination.Ellipsis 
            key="start-ellipsis" 
            className={styles.ellipsis}
          />
        );
      }
    }

    // Visible pages
    for (let page = startPage; page <= endPage; page++) {
      items.push(
        <BootstrapPagination.Item
          key={page}
          onClick={() => onPageChange(page)}
          active={currentPage === page}
          className={`${styles.pageItem} ${currentPage === page ? styles.activePage : ''}`}
        >
          {page}
        </BootstrapPagination.Item>
      );
    }

    // Last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        items.push(
          <BootstrapPagination.Ellipsis 
            key="end-ellipsis" 
            className={styles.ellipsis}
          />
        );
      }
      
      items.push(
        <BootstrapPagination.Item
          key={totalPages}
          onClick={() => onPageChange(totalPages)}
          active={currentPage === totalPages}
          className={`${styles.pageItem} ${currentPage === totalPages ? styles.activePage : ''}`}
        >
          {totalPages}
        </BootstrapPagination.Item>
      );
    }

    return items;
  };

  if (totalPages <= 1) {
    return showInfo && totalItems > 0 ? (
      <div className={styles.infoOnly}>
        <span className={styles.infoText}>
          Showing {totalItems} {totalItems === 1 ? 'item' : 'items'}
        </span>
      </div>
    ) : null;
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className={styles.paginationContainer}>
      {showInfo && (
        <Row className="align-items-center">
          <Col md={6} className={styles.infoCol}>
            <span className={styles.infoText}>
              Showing {startItem}-{endItem} of {totalItems} items
            </span>
          </Col>
          <Col md={6} className={styles.paginationCol}>
            <BootstrapPagination className={`justify-content-end ${styles.pagination}`}>
              <BootstrapPagination.Prev
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={styles.navButton}
              >
                ‹ Previous
              </BootstrapPagination.Prev>
              {renderPaginationItems()}
              <BootstrapPagination.Next
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={styles.navButton}
              >
                Next ›
              </BootstrapPagination.Next>
            </BootstrapPagination>
          </Col>
        </Row>
      )}
      
      {!showInfo && (
        <BootstrapPagination className={`justify-content-center ${styles.pagination}`}>
          <BootstrapPagination.Prev
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={styles.navButton}
          >
            ‹ Previous
          </BootstrapPagination.Prev>
          {renderPaginationItems()}
          <BootstrapPagination.Next
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={styles.navButton}
          >
            Next ›
          </BootstrapPagination.Next>
        </BootstrapPagination>
      )}
    </div>
  );
};

export default Pagination;