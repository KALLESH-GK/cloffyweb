import React from 'react';

// This component displays a two-column section with a stack of two images
// on the left and a text block on the right, with images sized similarly to
// the cards in the Explore component.
const ImageGrid = () => {
  // Define the specific styles from the Figma design for the images
  const imageStyles = {
    borderRadius: '20px',
    boxShadow: '7px 4px 11.6px 2px rgba(0, 0, 0, 0.43)',
  };

  return (
    <div className="mx-auto my-12 px-4 md:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-start gap-8 lg:gap-12">
        {/* Left column for the stacked images */}
        <div className="flex flex-col items-center lg:items-start space-y-8">
          {/* Top image container with a fixed size to match Explore card images */}
          <div className="w-full max-w-[384px] h-[240px] overflow-hidden">
            <img
              src="Rectangle.png"
              alt="A delicious healthy bowl."
              className="w-full h-full object-cover"
              style={{ ...imageStyles, fontFamily: 'Poppins, sans-serif' }}
            />
          </div>
          {/* Bottom image container with a fixed size and a negative margin
              to create a staggered, overlapping effect */}
          <div className="w-full max-w-[384px] h-[240px] overflow-hidden -mt-8 md:-mt-16 ml-8 md:ml-12 relative z-10">
            <img
              src="Rectangle.png"
              alt="Fresh produce and ingredients."
              className="w-full h-full object-cover"
              style={{ ...imageStyles, fontFamily: 'Poppins, sans-serif' }}
            />
          </div>
        </div>

        {/* Right column for the text content */}
        <div className="relative mt-8 lg:mt-0 p-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
          <h2 className="text-4xl font-bold text-[#42241C] mb-4">
            Our Wellness Story
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Cloffy Was Born From A Craving For Comforting, Nutritious Meals And Energizing Beverages That Fit Today's Fast-Paced Lifestyle. We Wanted A Place Where Wellness Wasn't Just A Trend, But A Way Of Life — A Café Where You Can Sip A Bold Cup of Coffee, Relax Over A Soothing Herbal Tea, Or Refuel With A Vibrant Smoothie Bowl Made From Clean, Wholesome Ingredients.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageGrid;
