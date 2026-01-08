import './BookPage.css'

const BookPage = ({ children, pageNumber, isFlipping, direction }) => {
  return (
    <div 
      className={`book-page ${isFlipping ? `flipping-${direction}` : ''}`}
      data-page={pageNumber}
    >
      {isFlipping && (
        <div className={`page-flip-layer page-flip-${direction}`}>
          <div className="page-flip-front"></div>
          <div className="page-flip-back"></div>
        </div>
      )}
      <div className="page-content">
        {children}
      </div>
      {pageNumber !== undefined && (
        <div className="page-number">{pageNumber + 1}</div>
      )}
    </div>
  )
}

export default BookPage
