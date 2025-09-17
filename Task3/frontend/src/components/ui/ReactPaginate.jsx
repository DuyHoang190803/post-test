import ReactPaginate from 'react-paginate';
import styles from './ReactPaginate.module.css';

const PaginationComponent = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  showInfo = false,
  totalItems = 0,
  itemsPerPage = 10
}) => {
  const handlePageClick = (event) => {
    onPageChange(event.selected + 1); // react-paginate uses 0-based indexing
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
        <div className={styles.infoRow}>
          <span className={styles.infoText}>
            Showing {startItem}-{endItem} of {totalItems} items
          </span>
        </div>
      )}
      
      <div className={styles.paginationWrapper}>
        <ReactPaginate
          previousLabel={
            <span className={styles.navLabel}>
              <i className={styles.navIcon}>‹</i>
              Previous
            </span>
          }
          nextLabel={
            <span className={styles.navLabel}>
              Next
              <i className={styles.navIcon}>›</i>
            </span>
          }
          breakLabel={<span className={styles.breakLabel}>...</span>}
          pageCount={totalPages}
          marginPagesDisplayed={2}
          pageRangeDisplayed={3}
          onPageChange={handlePageClick}
          forcePage={currentPage - 1} // Convert to 0-based
          containerClassName={styles.pagination}
          pageClassName={styles.pageItem}
          pageLinkClassName={styles.pageLink}
          previousClassName={styles.prevItem}
          previousLinkClassName={styles.prevLink}
          nextClassName={styles.nextItem}
          nextLinkClassName={styles.nextLink}
          breakClassName={styles.breakItem}
          breakLinkClassName={styles.breakLink}
          activeClassName={styles.activePage}
          disabledClassName={styles.disabled}
        />
      </div>
    </div>
  );
};

export default PaginationComponent;