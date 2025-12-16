import React from "react";

const BookingSuccessModal = ({ onTrack }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
      <div className="w-[340px] md:w-[400px] rounded-md shadow-lg overflow-hidden">
        <div className="bg-yellow-400 p-4 flex flex-col items-center">
          <div className="bg-white p-2 rounded-full mb-2">
            <img src="/success-icon.png" alt="Success" className="w-8 h-8" />
          </div>
          <h2 className="text-white font-semibold text-lg">
            Booking Successful!
          </h2>
        </div>
        <div className="bg-white p-4 text-center">
          <p className="text-gray-700 text-sm">
            Your Taxi has been booked. Thank you for choosing TorTaxi! Sit back
            and relax while your driver arrives shortly.
          </p>
          <button
            onClick={onTrack}
            className="mt-4 bg-yellow-400 text-white px-4 py-2 rounded-md font-semibold hover:bg-yellow-500"
          >
            Track Location
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccessModal;
