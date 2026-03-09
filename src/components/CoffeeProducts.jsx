import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

function Detox() {
  const coffeeProducts = [
    {
      id: 1,
      name: "Black Coffee",
      image: "/c1.png"
    },
    {
      id: 2,
      name: "Authentic Filter Coffee",
      
      image: "/c2.png"
    },
    {
      id: 3,
      name: "Vanilla  Hot Coffee",
      image: "/c3.png"
    },
     {
      id: 4,
      name: "Blueberry Hot Coffee",
      image: "/c4.png"
    },
     {
      id: 5,
      name: "Hazelnut Hot Coffee",
      image: "/c5.png"
    },
     {
      id: 6,
      name: "Chocolate  Hot  Coffee",
      image: "/c6.png"
    },
       {
      id: 7,
      name: "Vanilla Cold Coffee",
      image: "/c7.png"
    },
       {
      id: 8,
      name: "Blueberry Cold Coffee",
      image: "/c8.png"
    },
    {
      id: 9,
      name: "Hazelnut Cold Coffee",
      image: "/D4.png"
    },
    {
      id: 10,
      name: "Chocolate Cold  Coffee",
      image: "/D4.png"
    },

  ];

  return (
    <Box
      className="rounded-3xl mt-6 mb-6"
      sx={{
        backgroundColor: 'white',
        padding: { xs: 2, sm: 3, md: 4 },
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      }}
    >
      {/* Section Title */}
      <Box sx={{ textAlign: 'center', marginBottom: { xs: 2, md: 3 } }}>
        <Typography
          variant="h3"
          component="h2"
          sx={{
            fontWeight: 'bold',
            color: '#42241C',
            fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem' },
            marginBottom: { xs: 1, md: 2 }
          }}
        >
          OUR COFFEE COLLECTION
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: '#374151',
            fontWeight: 300,
            fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' }
          }}
        >
          Discover our handcrafted cold brew collection
        </Typography>
      </Box>

      {/* Products Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, 1fr)',  // 2 columns on mobile - much better spacing
            sm: 'repeat(3, 1fr)',   // 3 columns on small screens
            md: 'repeat(4, 1fr)',   // 4 columns on medium screens
            lg: 'repeat(4, 1fr)',   // 4 columns on large screens
            xl: 'repeat(5, 1fr)',   // 5 columns on extra large
            '2xl': 'repeat(6, 1fr)' // 6 columns on 2xl screens
          },
          gap: { xs: 2, sm: 2.5, md: 3, lg: 4, xl: 5 }, // Better spacing
          maxWidth: '100%',
          margin: '0 auto'
        }}
      >
        {coffeeProducts.map((product) => (
          <Card
            key={product.id}
            sx={{
              backgroundColor: '#F7F3F0',
              borderRadius: { xs: '16px', md: '20px' },
              overflow: 'hidden',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              height: { xs: '340px', sm: '360px', md: '380px' }, // Increased mobile height
              display: 'flex',
              flexDirection: 'column',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              }
            }}
          >
            {/* Product Image Container */}
            <Box
              sx={{
                height: { xs: '200px', sm: '200px', md: '220px', xl: '240px', '2xl': '260px' }, // Better mobile height
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#42241C',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Circular background for image */}
              <Box
                sx={{
                  width: { xs: '120px', sm: '140px', md: '160px', xl: '180px', '2xl': '200px' }, // Larger mobile size
                  height: { xs: '120px', sm: '140px', md: '160px', xl: '180px', '2xl': '200px' },
                  borderRadius: '50%',
                  backgroundColor: '#F7F3F0',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: { xs: '8px', md: '10px' },
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '80%',
                    height: '80%',
                    objectFit: 'cover',
                    borderRadius: '50%',
                    transition: 'transform 0.3s ease',
                  }}
                  onError={(e) => {
                    e.target.style.backgroundColor = '#F3F4F6';
                    e.target.alt = 'Coffee drink';
                  }}
                />
              </Box>
            </Box>

            {/* Product Details */}
            <CardContent
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: { xs: 2, sm: 2.5, md: 3 }, // Better mobile padding
                textAlign: 'center'
              }}
            >
              <Box sx={{ marginBottom: { xs: 1.5, md: 2 } }}>
                <Typography
                  variant="h6"
                  component="h3"
                  sx={{
                    fontWeight: 'bold',
                    color: '#42241C',
                    fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' }, // Larger mobile text
                    lineHeight: 1.3,
                    minHeight: { xs: '44px', sm: '48px', md: '50px' }, // Better mobile height
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center'
                  }}
                >
                  {product.name}
                </Typography>
              </Box>

              {/* Price */}
              {/* <Box
                sx={{
                  backgroundColor: '#42241C',
                  color: 'white',
                  borderRadius: { xs: '10px', md: '12px' },
                  padding: { xs: '8px 16px', md: '10px 18px' }, // Better mobile padding
                  display: 'inline-block',
                  margin: '0 auto',
                  boxShadow: '0 4px 12px rgba(66, 36, 28, 0.3)',
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 'bold',
                    fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' } // Larger mobile price text
                  }}
                >
                  {product.price}
                </Typography>
              </Box> */}
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

export default Detox;