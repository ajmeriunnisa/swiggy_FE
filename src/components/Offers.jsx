import React from "react";

const Offers = () => {
  const offers = [
    { id: 1, title: "Flat 50% Off", desc: "Get 50% off on your first order!" },
    { id: 2, title: "Free Delivery", desc: "Enjoy free delivery on orders above ₹199." },
    { id: 3, title: "Buy 1 Get 1 Free", desc: "Available on select restaurants." },
    { id: 4, title: "Combo Deals", desc: "Delicious combo meals starting at ₹149." },
  ];

  return (
    <div className=" bg-gray-50 flex flex-col items-center py-10 px-4">
      <h2 className="text-3xl font-bold text-orange-600 mb-2">Offers & Deals</h2>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        Grab the best deals from your favorite restaurants near you!
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-800">{offer.title}</h3>
            <p className="text-gray-600 mt-2">{offer.desc}</p>
            <button className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition">
              Claim Offer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offers;
