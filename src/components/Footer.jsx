import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';

// A complete, self-contained React app with the updated Footer component.

  const Footer = () => {
    return (
      <Box
        component="footer"
        sx={{
          backgroundColor: '#401A13',
          color: 'white',
          padding: { xs: 3, sm: 4, md: 6, lg: 8 },
          marginTop: { xs: 6, md: 8 },
          width: '100%',
          maxWidth: '100vw', // Prevent horizontal overflow
          overflow: 'hidden',
          boxSizing: 'border-box'
        }}
      >
        <Container 
          maxWidth={false}
          sx={{ 
            maxWidth: {
              xs: '100%',
              sm: '100%', 
              md: '100%',
              lg: '1200px',
              xl: '1400px'
            },
            px: { xs: 2, sm: 3, md: 4, lg: 5 },
            mx: 'auto',
            width: '100%',
            boxSizing: 'border-box'
          }}
        >
          {/* Main Footer Grid */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr 1fr',
                md: '1fr 1fr 1fr',
                lg: '1.2fr 0.8fr 1fr 1fr 1.2fr'
              },
              gap: { xs: 3, sm: 3, md: 4, lg: 3 },
              alignItems: 'start',
              width: '100%',
              maxWidth: '100%'
            }}
          >
            {/* Cloffy Logo and Description */}
            <Box sx={{ 
              gridColumn: { xs: '1', lg: '1' },
              minWidth: 0, // Prevents overflow
              width: '100%'
            }}>
              <Box
                component="img"
                src="cloffylogo.png"
                alt="Cloffy Logo"
                sx={{
                  height: { xs: '45px', sm: '50px', md: '60px', lg: '70px' },
                  width: 'auto',
                  marginBottom: 2,
                  filter: 'brightness(0) invert(1)',
                  maxWidth: '100%'
                }}
              />
              <Typography
                variant="body2"
                sx={{
                  fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' },
                  lineHeight: 1.6,
                  color: '#E5E7EB',
                  maxWidth: { xs: '100%', lg: '280px' },
                  wordWrap: 'break-word'
                }}
              >
                Where Food Meets Health & Culture Comes Alive
              </Typography>
            </Box>

            {/* Quick Links */}
            <Box sx={{ 
              gridColumn: { xs: '1', sm: '2', lg: '2' },
              minWidth: 0,
              width: '100%'
            }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 'bold',
                  marginBottom: 2.5,
                  fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem' }
                }}
              >
                Quick Links
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {[
                  { text: 'Home', path: '#' },
                  { text: 'About Us', path: '#' },
                  { text: 'Menu', path: '#' },
                  { text: 'Contact', path: '#' }
                ].map((link, index) => (
                  <Box component="li" key={index} sx={{ marginBottom: 1.2 }}>
                    <Typography
                      component="a" // Use an <a> tag for the link behavior
                      href={link.path} // Set a dummy href since internal routing is not supported in this format
                      sx={{
                        color: '#E5E7EB',
                        textDecoration: 'none',
                        fontSize: { xs: '0.85rem', sm: '0.9rem', md: '0.95rem' },
                        display: 'block',
                        paddingLeft: 2,
                        position: 'relative',
                        cursor: 'pointer',
                        wordWrap: 'break-word',
                        '&:before': {
                          position: 'absolute',
                          left: 0,
                          color: '#E5E7EB'
                        },
                        '&:hover': {
                          color: 'white',
                          textDecoration: 'underline'
                        }
                      }}
                    >
                      {link.text}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Located At */}
            <Box sx={{ 
              gridColumn: { xs: '1', sm: '1', md: '3', lg: '3' },
              minWidth: 0,
              width: '100%'
            }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 'bold',
                  marginBottom: 2.5,
                  fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem' }
                }}
              >
                Located At
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.9rem' },
                  lineHeight: 1.6,
                  color: '#E5E7EB',
                  wordWrap: 'break-word',
                  maxWidth: '100%'
                }}
              >
                #050C backyard of<br />
                Gandhada kote, K. R.<br />
                Puram, Near Malnad<br />
                Hospital, Hassan -<br />
                573201
              </Typography>
            </Box>

            {/* Contact Us - Now with hyperlinks! */}
            <Box sx={{ 
              gridColumn: { xs: '1', sm: '2', md: '1', lg: '4' },
              minWidth: 0,
              width: '100%'
            }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 'bold',
                  marginBottom: 2.5,
                  fontSize: { xs: '0.95rem', sm: '1rem', md: '1.1rem' }
                }}
              >
                Contact Us
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8 }}>
                {/* Phone Link */}
                <a href="tel:+916363703837" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.9rem' },
                      color: '#E5E7EB',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2,
                      wordBreak: 'break-word',
                      maxWidth: '100%',
                      '&:hover': {
                        color: 'white',
                        textDecoration: 'underline'
                      }
                    }}
                  >
                    <PhoneIcon sx={{ fontSize: '1rem', color: '#E5E7EB', flexShrink: 0 }} />
                    +91 6363703837
                  </Typography>
                </a>
                {/* Email Link */}
                <a href="mailto:cloffy@hertes.co.in" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.9rem' },
                      color: '#E5E7EB',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2,
                      wordBreak: 'break-word',
                      maxWidth: '100%',
                      '&:hover': {
                        color: 'white',
                        textDecoration: 'underline'
                      }
                    }}
                  >
                    <EmailIcon sx={{ fontSize: '1rem', color: '#E5E7EB', flexShrink: 0 }} />
                    <Box component="span" sx={{ wordBreak: 'break-word', minWidth: 0 }}>cloffy@hertes.co.in</Box>
                  </Typography>
                </a>
                {/* YouTube Link */}
                <a href="https://www.youtube.com/@cloffyfood" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.9rem' },
                      color: '#E5E7EB',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2,
                      wordBreak: 'break-word',
                      maxWidth: '100%',
                      '&:hover': {
                        color: 'white',
                        textDecoration: 'underline'
                      }
                    }}
                  >
                    <YouTubeIcon sx={{ fontSize: '1rem', color: '#E5E7EB', flexShrink: 0 }} />
                    <Box component="span" sx={{ wordBreak: 'break-word', minWidth: 0 }}>youtube.com/@cloffyfood</Box>
                  </Typography>
                </a>
                {/* Instagram Link */}
                <a href="https://www.instagram.com/hertes_cloffy" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.9rem' },
                      color: '#E5E7EB',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2,
                      wordBreak: 'break-word',
                      maxWidth: '100%',
                      '&:hover': {
                        color: 'white',
                        textDecoration: 'underline'
                      }
                    }}
                  >
                    <InstagramIcon sx={{ fontSize: '1rem', color: '#E5E7EB', flexShrink: 0 }} />
                    hertes_cloffy
                  </Typography>
                </a>
              </Box>
            </Box>

            {/* Map Section */}
            <Box sx={{ 
              gridColumn: { xs: '1', sm: '1 / -1', md: '2 / -1', lg: '5' },
              minWidth: 0,
              width: '100%',
              maxWidth: '100%'
            }}>
              <Box
                sx={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  height: { xs: '180px', sm: '200px', md: '250px', lg: '280px' },
                  width: '100%',
                  maxWidth: '100%'
                }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.4255346031023!2d76.1092782743035!3d13.00855161406865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba5490063b44773%3A0x1b39ca0477183f76!2sCLOFFY%20CAFE!5e0!3m2!1sen!2sin!4v1754982598777!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Cloffy Cafe Location"
                />
              </Box>
            </Box>
          </Box>

          {/* Bottom Copyright */}
          <Box
            sx={{
              borderTop: '1px solid rgba(255,255,255,0.2)',
              marginTop: { xs: 3, sm: 4, md: 5, lg: 6 },
              paddingTop: { xs: 2.5, sm: 3, md: 4 },
              textAlign: 'center',
              width: '100%'
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.85rem', lg: '0.9rem' },
                color: '#E5E7EB',
                wordWrap: 'break-word',
                px: { xs: 1, sm: 2 },
                maxWidth: '100%'
              }}
            >
              © 2025Cloffy. All rights reserved. | Where Food Meets Health & Culture Comes Alive
            </Typography>
          </Box>
        </Container>
      </Box>
    );
  };
  
  

export default Footer;
