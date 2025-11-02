import React from "react";
type handlePagePaginationProps = {
  page: number;
  totalPages: number;
  handlePageChange: (page: number) => void;
};
const HandlePagePagination = ({
  page,
  totalPages,
  handlePageChange,
}: handlePagePaginationProps) => {
  return (
    <>
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
          className={`px-4 py-2 rounded-md border border-pink-600 transition-all ${
            page === 1
              ? "text-gray-500 border-gray-600 cursor-not-allowed"
              : "hover:bg-pink-600 hover:text-white"
          }`}
        >
          قبلی
        </button>

        <div className="flex gap-2">
          {[...Array(totalPages)].map((_, index) => {
            const pageNumber = index + 1;
            return (
              <button
                key={index}
                onClick={() => handlePageChange(pageNumber)}
                className={`w-9 h-9 rounded-md text-sm font-medium transition-all ${
                  page === pageNumber
                    ? "bg-pink-600 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
          className={`px-4 py-2 rounded-md border border-pink-600 transition-all ${
            page === totalPages
              ? "text-gray-500 border-gray-600 cursor-not-allowed"
              : "hover:bg-pink-600 hover:text-white"
          }`}
        >
          بعدی
        </button>
      </div>
    </>
  );
};

export default HandlePagePagination;
