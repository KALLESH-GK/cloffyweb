import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Explore from '../components/Explore';
import CoffeeProducts from '../components/CoffeeProducts';
import Detox from '../components/Detox'; 
import Fiber from '../components/Fiber';
import Smoothi from '../components/Smoothi';
import Noodles from '../components/Noodles';
import Bowl from '../components/Bowl';
import Shakes from '../components/Shakes';
import Kanji from '../components/Kanji';
import { Box, Button, Typography } from '@mui/material';

function MenuPage() {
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
                      Know more...
                    </Button>
        
                  </Box>
                </Box>

        {/* Coffee Products Section */}
        <Box sx={{ mt: 0 }}>
          <CoffeeProducts />
        </Box>
        
         <Box sx={{ mt: 0 }}>
          <Shakes/>
        </Box>
        
         <Box sx={{ mt: 0 }}>
          <Kanji />
        </Box>

        <Box sx={{ mt: 0 }}>
          <Detox />
        </Box>
        
        
        <Box sx={{ mt: 0 }}>
          <Fiber />
        </Box>
        
        <Box sx={{ mt: 0 }}>
          <Smoothi />
        </Box>
        
        <Box sx={{ mt: 0 }}>
          <Noodles />
        </Box>

        <Box sx={{ mt: 0 }}>
          <Bowl />
        </Box>
        
        <Explore />
        <Footer />
      </div>
    </div>
  );
}

export default MenuPage;