import React from 'react';
import { Rating } from '@smastrom/react-rating';
import '@smastrom/react-rating/style.css';
import { UserRoundCheck } from 'lucide-react';

const Review = ({ reviews }) => {
  return (
    <div className="w-full mt-6 px-4">
      <h4 className="text-2xl font-bold text-gray-800 mb-4">Customer Reviews</h4>

      {reviews && reviews.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
          {reviews.map((review) => (
            <div
              key={review._id}
              className="bg-white shadow-md rounded-xl p-5 transition-transform hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Header */}
              <div className="flex items-center mb-2">
                <div className="bg-gray-200 p-2 rounded-full mr-3">
                  <UserRoundCheck className="h-5 w-5 text-gray-600"/>
                </div>
                <div>
                  <p className="text-gray-800 font-medium">
                    {review.profile?.cus_name || 'Anonymous'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(review?.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-700 text-sm mb-3">
                {review.des}
              </p>

              {/* Rating */}
              <div className="flex items-center">
                <Rating style={{ maxWidth: 120 }} value={review.rating} readOnly />
                <span className="ml-2 text-sm text-gray-500">({review.rating} / 5)</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-md shadow-sm">
          <h4 className="text-lg font-medium">No Reviews Yet</h4>
        </div>
      )}
    </div>
  );
};

export default Review;
