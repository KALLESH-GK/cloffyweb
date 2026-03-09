import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Explore from '../components/Explore';
import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  // Image slider setup for Fuel Your Day section
  const navigate = useNavigate();
  const images = [
    '/hero1.png',
    '/cup.jpg',
    'aboupage/wellness2.png',
    '/ss1.png'
  ];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    // Main container
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-none xl:max-w-[90%] 2xl:max-w-[85%] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <Navbar />
      
        {/* Hero Section */}
        <Box
          className="relative mt-8 rounded-3xl overflow-hidden"
          sx={{
            
            backgroundImage: "url('/Rectangle.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: { xs: 300, md: 450, xl: 500, '2xl': 550 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            color: 'white',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          }}
        >
          <Box className="absolute inset-0 bg-black opacity-50"></Box>
          <Box className="relative z-10 p-4 md:p-8 w-full">
            <Typography 
              variant="h3" 
              component="h1" 
              className="font-bold sm:text-5xl lg:text-6xl"
              sx={{
                mt:12,
                textShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
                marginBottom: 2,
                fontSize: { xs: '2rem', sm: '3rem', md: '3.5rem', lg: '4rem', xl: '4.5rem', '2xl': '5rem' }
              }}
            >
              Culture With Health Blend
            </Typography>
            <Typography 
              variant="h5" 
              component="p" 
              className="mt-4 font-light sm:text-2xl"
              sx={{
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
                fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem', lg: '2rem', xl: '2.25rem', '2xl': '2.5rem' }
              }}
            >
              Healthy Food • Rich Culture • Bold Flavors
            </Typography>
           <Button
              variant="contained"
              onClick={() => navigate('/menu')}
              sx={{
                mt:2,
                display: 'inline-flex',
                padding: { xs: '10px 20px', md: '12px 24px', xl: '14px 28px', '2xl': '16px 32px' },
                justifyContent: 'center',
                alignItems: 'center',
                gap: '10px',
                borderRadius: '12px',
                background: '#FFF',
                color: 'text.primary',
                fontWeight: 'bold',
                textTransform: 'none',
                fontSize: { xs: '1rem', xl: '1.1rem', '2xl': '1.2rem' },
                boxShadow:
                  '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: '#FFF',
                  transform: 'translateY(-2px)',
                  boxShadow:
                    '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                },
              }}
            >
              Explore Menu
            </Button>

          </Box>
        </Box>

        {/* Welcome Section */}
        <Box
          className="relative rounded-3xl overflow-hidden mt-12"
          sx={{
            backgroundColor: 'white',
            minHeight: { xs: 300, md: 400, xl: 450, '2xl': 500 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            color: 'text.primary',
            px: { xs: 2, md: 6, xl: 8, '2xl': 10 },
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          }}
        >
          <Box className="relative z-10 p-4 md:p-8 w-full max-w-5xl">
            <Typography 
              variant="h3" 
              component="h2" 
              sx={{ 
                fontWeight: 'bold',
                color:'#401A13',
                fontSize: '44px',
              }} 
              className="sm:text-5xl lg:text-6xl"
            >
              Welcome to Cloffy
            </Typography>
            <Typography 
              variant="h5" 
              component="p" 
              sx={{ 
                mt: 2, 
                fontWeight: 300, 
                color:'#401A13',
                fontSize: '24px'
              }} 
              className="sm:text-2xl"
            >
              Where food meets health and culture comes alive.
            </Typography>
            <Typography
              variant="body1"
              sx={{ 
                mt: 4, 
                fontWeight: 'bold', 
                color: '#401A13',
                fontSize: '20px',
                maxWidth: '80%',
                mx: 'auto'
              }}
              className="leading-relaxed text-center max-w-2xl mx-auto"
            >
              At Cloffy, we believe food is more than just sustenance - it's a source of energy, joy, connection,
              and healing. Every dish we create is a mindful blend of{' '}
              <span style={{ color: '#401A13', fontWeight: 'bold' }}>tradition and innovation</span>, combining
              the wisdom of age-old recipes with the science of modern nutrition.
            </Typography>
          </Box>
        </Box>

        {/* Fuel Your Day Section with Image Slider */}
        <Box
          className="rounded-3xl mt-12 mb-8"
          sx={{
            backgroundColor: '#F7F3F0',
            padding: { xs: 4, md: 6, xl: 8, '2xl': 10 },
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: 4, md: 6, xl: 8, '2xl': 10 },
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            maxWidth: '100%',
            // mx: 'auto'
          }}
        >
          {/* Image Left (Auto changing) */}
          <Box
            sx={{
              flexShrink: 0,
              width: { xs: '100%', md: '400px', xl: '480px', '2xl': '560px' },
              height: { xs: 'auto', md: '300px', xl: '360px', '2xl': '420px' }
            }}
          >
            <img
              src={images[currentImage]}
              alt="Healthy food and drinks"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '20px',
                backgroundColor: '#F7F3F0',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'scale(1.02)';
                e.target.style.boxShadow = '0 35px 60px -12px rgba(0, 0, 0, 0.3), 0 15px 25px -5px rgba(0, 0, 0, 0.1)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 10px 15px -3px rgba(0, 0, 0, 0.1)';
              }}
              onError={(e) => {
                e.target.src = '';
                e.target.style.backgroundColor = '#F7F3F0';
              }}
            />
          </Box>

          {/* Text Right */}
          <Box
            sx={{
              flex: 1,
              maxWidth: { xs: '100%', md: '500px', xl: '600px', '2xl': '700px' },
              textAlign: { xs: 'center', md: 'left' }
            }}
          >
            <Typography
              variant="h4"
              component="h3"
              sx={{
                fontWeight: 'bold',
                color: '#42241C',
                fontSize: "44px",
                // lineHeight: 1.2,
                 marginBottom: 2
              }}
            >
              Fuel Your Day, Your Way
            </Typography>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 'bold',
                color: '#42241C',
                fontSize:'28px',
                marginBottom: 1
              }}
            >
              Whether You're:
            </Typography>

            <Box component="ul" sx={{ listStyle: 'disc', paddingLeft: "18px", margin: 0, fontsize:"22px"}}>
              {[
                'Starting Your Morning With A Bold, Aromatic Cup Of Coffee.',
                'Unwinding With A Soothing Herbal Tea.',
                'Savoring A Vibrant Smoothie Bowl Or Fresh Salad.',
                'Recharging With A Nourishing Wellness Bowl.'
              ].map((item, index) => (
                <Box
                  component="li"
                  key={index}
                  sx={{
                    // fontSize: { xs: '1rem', md: '1.125rem', xl: '1.2rem', '2xl': '1.3rem' },
                    // lineHeight: 1.6,
                    color: '#374151',
                    // marginBottom: 2,
                     textAlign:'left !important'
                  }}
                >
                  {item}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Our Wellness Story Section */}
        <Box
          className="rounded-3xl mt-12 mb-8"
          sx={{
            backgroundColor: 'white',
            padding: { xs: 4, md: 6, xl: 8, '2xl': 10 },
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: 4, md: 8, xl: 10, '2xl': 12 },
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          }}
        >
          {/* Text Left */}
          <Box
            sx={{
              flex: 1,
              maxWidth: { xs: '100%', md: '500px', xl: '600px', '2xl': '700px' },
            }}
          >
            <Typography
              variant="h4"
              component="h3"
              sx={{
                fontWeight: 'bold',
                color: '#42241C',
                fontSize: "44px",
                lineHeight: 1.2,
                marginBottom: 3
              }}
            >
              Our Wellness Story
            </Typography>

            <Typography
              variant="body1"
              sx={{
                fontSize: '16px',
                lineHeight: 1.5,
                color: '#374151',
                marginBottom: 4,
                textAlign: 'justify'
              }}
            >
              Cloffy Was Born From The Craving For Comforting, Nutritious Meals And Energizing Beverages That Fit Today's Fast-Paced Lifestyle. We Blend The Warmth Of Homemade Food With The Science Of Nutrition, Offering Plant-Based High-Protein Snacks, Healing Teas, Flavorful Coffee, And Personalized Meals To Support Modern Wellness. With A Focus On Clean Ingredients, Cultural Richness, And Functional Health, Cloffy Bridges Tradition With Innovation To Serve Food That Fuels Both Body And Soul.
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate('/about')}
              sx={{
                bgcolor: '#42241C',
                color: 'white',
                borderRadius: 2,
                fontWeight: 'bold',
                textTransform: 'none',
                paddingX: { xs: 3, xl: 4, '2xl': 5 },
                paddingY: { xs: 1.5, xl: 1.75, '2xl': 2 },
                fontSize: { xs: '1rem', xl: '1.1rem', '2xl': '1.2rem' },
                boxShadow: '0 10px 15px -3px rgba(66, 36, 28, 0.3), 0 4px 6px -2px rgba(66, 36, 28, 0.1)',
                transition: 'all 0.3s ease',
                '&:hover': { 
                  bgcolor: '#2D1812',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 15px 25px -5px rgba(66, 36, 28, 0.4), 0 8px 10px -3px rgba(66, 36, 28, 0.2)'
                },
              }}
            >
              Know more...
            </Button>
          </Box>

          {/* Image Grid Right */}
          <Box
            sx={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: { xs: 2, xl: 3, '2xl': 4 },
              maxWidth: { xs: '100%', md: '450px', xl: '540px', '2xl': '630px' }
            }}
          >
            {/* Large image top */}
            <Box sx={{ gridColumn: '1 / 3', gridRow: '1' }}>
              <img
                src="/aboupage/wellness1.png"
                alt="Restaurant interior with warm lighting"
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover',
                  borderRadius: '16px',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'scale(1.02)';
                  e.target.style.boxShadow = '0 25px 35px -5px rgba(0, 0, 0, 0.25), 0 15px 15px -5px rgba(0, 0, 0, 0.15)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1)';
                }}
                onError={(e) => {
                  e.target.style.backgroundColor = '#F3F4F6';
                  e.target.alt = 'Restaurant interior';
                }}
              />
            </Box>
            
            {/* Bottom left image */}
            <Box sx={{ gridColumn: '1', gridRow: '2' }}>
              <img
                 src="/aboupage/wellness2.png"
                alt="Healthy smoothie bowl"
                style={{
                  width: '100%',
                  height: '160px',
                  objectFit: 'cover',
                  borderRadius: '12px',
                  boxShadow: '0 15px 20px -5px rgba(0, 0, 0, 0.2), 0 8px 8px -3px rgba(0, 0, 0, 0.1)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 20px 30px -5px rgba(0, 0, 0, 0.25), 0 12px 12px -3px rgba(0, 0, 0, 0.15)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 15px 20px -5px rgba(0, 0, 0, 0.2), 0 8px 8px -3px rgba(0, 0, 0, 0.1)';
                }}
                onError={(e) => {
                  e.target.style.backgroundColor = '#F3F4F6';
                  e.target.alt = 'Healthy bowl';
                }}
              />
            </Box>
            
            {/* Bottom right image */}
            <Box sx={{ gridColumn: '2', gridRow: '2' }}>
              <img
              src="/aboupage/wellness3.png"
                alt="Fresh smoothies and juices"
                style={{
                  width: '100%',
                  height: '160px',
                  objectFit: 'cover',
                  borderRadius: '12px',
                  boxShadow: '0 15px 20px -5px rgba(0, 0, 0, 0.2), 0 8px 8px -3px rgba(0, 0, 0, 0.1)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'scale(1.05)';
                  e.target.style.boxShadow = '0 20px 30px -5px rgba(0, 0, 0, 0.25), 0 12px 12px -3px rgba(0, 0, 0, 0.15)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 15px 20px -5px rgba(0, 0, 0, 0.2), 0 8px 8px -3px rgba(0, 0, 0, 0.1)';
                }}
                onError={(e) => {
                  e.target.style.backgroundColor = '#F3F4F6';
                  e.target.alt = 'Fresh beverages';
                }}
              />
            </Box>
          </Box>
        </Box>
        <Explore />
        <Footer />
      </div>
    </div>
  );
}

export default HomePage;