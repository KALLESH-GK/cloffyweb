import React from 'react';
import { Box, Typography, Button, Card } from '@mui/material';
import Navbar from '../components/Navbar';
import './aboutpage.css';
import Footer from '../components/Footer';
import Culturalrecipes from '../components/Culturalrecipes';
import Explore from '../components/Explore';
import { useNavigate } from 'react-router-dom';
// Assuming the FoodCategoryCards component is in the same folder as Explore
// import FoodCategoryCards from '../components/FoodCategoryCard'; 


function AboutPage() {
  const navigate = useNavigate();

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
                mt: 12,
                textShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
                marginBottom: 2,
                fontSize: { xs: '2rem', sm: '3rem', md: '3.5rem', lg: '4rem', xl: '4.5rem', '2xl': '5rem' }
              }}
            >
              More Than a Café — A Journey to Wellness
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
            onClick={()=>navigate("/menu")}

              variant="contained"
              sx={{
                mt: 2,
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

          {/* Fuel Your Day Section with Image Slider */}
              <div className="wellnesssection">

             
                <div className='container'>
                  {/* Image Left (Auto changing) */}
                  <div className='gridlayoutwellness'>
                  <div className='wellnessimages'>
                    <div  className='firstpart images'>
                      <img src='/aboupage/wellness1.png' alt='image'/>
                      <img src='/aboupage/wellness2.png' alt='image'/>
                    </div>

                    <div className='secondpart images'>
                      <img src='/aboupage/wellness3.png' alt='image'/>
                      <img src='/aboupage/wellness4.png' alt='image'/>
                    </div>

                  </div>
        
                    {/* Text Right */}
                    <div className='content'>  
                      <h2 className='wellnesshead'>Our Wellness Story</h2>
                      <p className='wellnesspara'>Cloffy was born from a craving for comforting, nutritious meals and energizing beverages that fit today’s fast-paced lifestyle. We wanted a place where wellness wasn’t just a trend, but a way of life — a café where you can sip a bold cup of coffee, relax over a soothing herbal tea, or refuel with a vibrant smoothie bowl made from clean, wholesome ingredients.</p>
                    </div>
                  </div>
                </div>
                 </div>

                {/* cultural recipes */}
                <div className="cultutalrecipes">
                   <div className="container">
                    <p className="text">We blend the homemade warmth of cultural recipes with modern functional nutrition, offering</p>
                      <div className="menu-grid">

                        <Culturalrecipes 
                          imageSrc="/aboupage/culturalrecipes/culturalr1.png" 
                          altText="A plate of plant-based high-protein snacks" 
                          title="Plant-based high-protein snacks" 
                        />
                         <Culturalrecipes 
                          imageSrc="/aboupage/culturalrecipes/culturalr2.png" 
                          altText="Healing teas & flavorful coffee" 
                          title="Healing teas & flavorful coffee" 
                        />
                         <Culturalrecipes 
                          imageSrc="/aboupage/culturalrecipes/culturalr3.png" 
                          altText="Nourishing wellness bowls & salads" 
                          title="Nourishing wellness bowls & salads" 
                        />
                         <Culturalrecipes 
                          imageSrc="/aboupage/culturalrecipes/culturalr4.png" 
                          altText="Personalized meals for your lifestyle" 
                          title="Personalized meals for your lifestyle" 
                        />

                         
                      </div>
                    </div>
                </div>

                {/* cloffy-prime*/}

                <div className="cloffy-prime-bring">
                   <div className="container">
                    {/*  cloffy prime */}
                    <div className='prime'>
                      <div className='content'>
                        <h2>The Cloffy Promise</h2>
                        <p>To create a healthier, happier community by making nutritious, personalized, and culturally inspired food a part of everyday life — turning food into a source of wellness, joy, and tradition.</p>

                      </div>
                      <div className='imgpart'>

                      <img src='/aboupage/prime-bring/prime.png' alt='cloffy prime'/>
                      </div>

                    </div>

                    {/* brings part */}
                    <div className='bringit'>
                       <div className='imgpart'>

                      <img src='/aboupage/prime-bring/brings.png' alt='Bring It to Life'/>
                      </div>
                      <div className='content'>
                        <h2>How We Bring It to Life</h2>
                        <p>To offer wholesome, plant-based meals and beverages that energize and heal. We promote preventive health through functional foods, mindful eating, and personalized nutrition plans, turning everyday meals into joyful, culturally rich experiences.</p>
                      </div>
                    </div>

                    </div>
                </div>

                
                 
        {/*  Explore menu component */}
        <Explore/>

                

        
        {/* Footer component */}
        <Footer />
      </div>
    </div>
  );
}

export default AboutPage;