import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Alert, Collapse, IconButton } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Define the API URL using the environment variables
const API_URL = import.meta.env.VITE_API_URL;

// Create a custom MUI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#42241C',
    },
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#42241C',
            borderWidth: '2px',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#42241C',
          },
        },
        notchedOutline: {
          borderColor: '#D4D4D4',
          transition: 'border-color 0.3s ease-in-out',
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          '&.Mui-focused': {
            color: '#42241C',
          },
        },
      },
    },
  },
});

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submissionStatus, setSubmissionStatus] = useState({
    message: '',
    severity: '', // 'success', 'error'
  });
  const [alertOpen, setAlertOpen] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlertOpen(false); // Close any existing alerts

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmissionStatus({
          message: 'Message sent successfully!',
          severity: 'success',
        });
        setAlertOpen(true);
        setFormData({ name: '', email: '', message: '' });
        // Optionally, you can navigate after a delay
        setTimeout(() => {
          navigate('/');
        }, 3000); // Navigate to home after 3 seconds
      } else {
        throw new Error(data.message || 'Something went wrong on the server.');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmissionStatus({
        message: `Error: ${error.message}`,
        severity: 'error',
      });
      setAlertOpen(true);
    }
  };

  return (
    <ThemeProvider theme={theme}>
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
                        Contact Us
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
                        Get In Touch
                      </Typography>
          
                    </Box>
                  </Box>

          {/* Main Contact Section */}
          <Box
            className="rounded-3xl mt-12 mb-8"
            sx={{
              backgroundColor: 'white',
              padding: { xs: 4, md: 6, xl: 8, '2xl': 10 },
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: { xs: 6, md: 8, xl: 10, '2xl': 12 },
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            }}
          >
            {/* Contact Form - Left Side */}
            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{ 
                flex: 1, 
                maxWidth: { md: '50%' },
                pr: { md: 2, xl: 4, '2xl': 6 }
              }}
            >
              <Typography
                variant="h4"
                component="h2"
                sx={{
                  fontWeight: 'bold',
                  color: '#42241C',
                  marginBottom: { xs: 3, xl: 4, '2xl': 5 },
                  fontSize: { xs: '1.75rem', sm: '2rem', md: '2.25rem', xl: '2.5rem', '2xl': '2.75rem' }
                }}
              >
                Send Us a Message
              </Typography>

              {/* In-form Notification Area */}
              <Collapse in={alertOpen}>
                <Alert
                  severity={submissionStatus.severity}
                  action={
                    <IconButton
                      aria-label="close"
                      color="inherit"
                      size="small"
                      onClick={() => {
                        setAlertOpen(false);
                      }}
                    >
                      <CloseIcon fontSize="inherit" />
                    </IconButton>
                  }
                  sx={{ 
                    mb: { xs: 2, xl: 3, '2xl': 4 },
                    fontSize: { xs: '0.875rem', xl: '1rem', '2xl': '1.125rem' }
                  }}
                >
                  {submissionStatus.message}
                </Alert>
              </Collapse>

              <TextField
                fullWidth
                label="Your Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                variant="outlined"
                margin="normal"
                required
                sx={{
                  mb: { xs: 2, xl: 3, '2xl': 4 },
                  '& .MuiInputBase-root': {
                    fontSize: { xs: '1rem', xl: '1.1rem', '2xl': '1.2rem' },
                    padding: { xs: '0', xl: '2px', '2xl': '4px' }
                  },
                  '& .MuiInputLabel-root': {
                    fontSize: { xs: '1rem', xl: '1.1rem', '2xl': '1.2rem' }
                  }
                }}
              />
              <TextField
                fullWidth
                label="Your Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                variant="outlined"
                margin="normal"
                required
                sx={{
                  mb: { xs: 2, xl: 3, '2xl': 4 },
                  '& .MuiInputBase-root': {
                    fontSize: { xs: '1rem', xl: '1.1rem', '2xl': '1.2rem' },
                    padding: { xs: '0', xl: '2px', '2xl': '4px' }
                  },
                  '& .MuiInputLabel-root': {
                    fontSize: { xs: '1rem', xl: '1.1rem', '2xl': '1.2rem' }
                  }
                }}
              />
              <TextField
                fullWidth
                label="Your Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                variant="outlined"
                margin="normal"
                multiline
                rows={4}
                required
                sx={{
                  mb: { xs: 3, xl: 4, '2xl': 5 },
                  '& .MuiInputBase-root': {
                    fontSize: { xs: '1rem', xl: '1.1rem', '2xl': '1.2rem' },
                    padding: { xs: '0', xl: '2px', '2xl': '4px' }
                  },
                  '& .MuiInputLabel-root': {
                    fontSize: { xs: '1rem', xl: '1.1rem', '2xl': '1.2rem' }
                  }
                }}
              />
              <Button
                type="submit"
                variant="contained"
                sx={{
                  bgcolor: '#42241C',
                  color: 'white',
                  borderRadius: 2,
                  fontWeight: 'bold',
                  textTransform: 'none',
                  paddingX: { xs: 3, md: 4, xl: 5, '2xl': 6 },
                  paddingY: { xs: 1.5, md: 1.75, xl: 2, '2xl': 2.25 },
                  fontSize: { xs: '1rem', xl: '1.1rem', '2xl': '1.2rem' },
                  boxShadow: '0 10px 15px -3px rgba(66, 36, 28, 0.3), 0 4px 6px -2px rgba(66, 36, 28, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    bgcolor: '#2D1812',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 15px 25px -5px rgba(66, 36, 28, 0.4), 0 8px 10px -3px rgba(66, 36, 28, 0.2)'
                  }
                }}
              >
                Send Message
              </Button>
            </Box>

            {/* Contact Information - Right Side */}
            <Box sx={{ 
              flex: 1, 
              maxWidth: { md: '50%' }, 
              mt: { xs: 4, md: 0 },
              pl: { md: 2, xl: 4, '2xl': 6 }
            }}>
              <Typography
                variant="h4"
                component="h2"
                sx={{
                  fontWeight: 'bold',
                  color: '#42241C',
                  marginBottom: { xs: 3, xl: 4, '2xl': 5 },
                  fontSize: { xs: '1.75rem', sm: '2rem', md: '2.25rem', xl: '2.5rem', '2xl': '2.75rem' }
                }}
              >
                Get in Touch
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  fontSize: '16px',
                  lineHeight: 1.7,
                  color: '#374151',
                  marginBottom: { xs: 4, xl: 5, '2xl': 6 },
                  textAlign: 'justify'
                }}
              >
                Ready to start your wellness journey with Cloffy? We're here to help! Whether you have questions about our menu, want to make a special request, or simply want to share your feedback, we'd love to connect with you.
              </Typography>

              {/* <Typography
                variant="h6"
                component="h3"
                sx={{
                  fontWeight: 'bold',
                  color: '#42241C',
                  marginTop: { xs: 2, xl: 3, '2xl': 4 },
                  marginBottom: { xs: 1, xl: 1.5, '2xl': 2 },
                  fontSize: { xs: '1.1rem', md: '1.25rem', xl: '1.35rem', '2xl': '1.45rem' }
                }}
              >
                Phone:
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ 
                fontSize: { xs: '1rem', md: '1.1rem', xl: '1.2rem', '2xl': '1.3rem' },
                mb: { xs: 0.5, xl: 1, '2xl': 1.5 }
              }}>
                +91 6363703837
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ 
                fontSize: { xs: '1rem', md: '1.1rem', xl: '1.2rem', '2xl': '1.3rem' },
                mb: { xs: 2, xl: 3, '2xl': 4 }
              }}>
                +91 9141369696
              </Typography>

              <Typography
                variant="h6"
                component="h3"
                sx={{
                  fontWeight: 'bold',
                  color: '#42241C',
                  marginTop: { xs: 3, xl: 4, '2xl': 5 },
                  marginBottom: { xs: 1, xl: 1.5, '2xl': 2 },
                  fontSize: { xs: '1.1rem', md: '1.25rem', xl: '1.35rem', '2xl': '1.45rem' }
                }}
              >
                Email:
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ 
                fontSize: { xs: '1rem', md: '1.1rem', xl: '1.2rem', '2xl': '1.3rem' },
                mb: { xs: 0.5, xl: 1, '2xl': 1.5 }
              }}>
                cloffy@hertes.co.in
              </Typography> */}
              <Box
  sx={{
    display: 'flex',
    flexDirection: { xs: 'column', sm: 'row' }, // column on mobile, row on desktop
    // justifyContent: 'space-between', // optional: spread them out horizontally
    alignItems: { xs: 'flex-start', sm: 'flex-start' },
    gap: { xs: 2, md: 4, xl: 8 }, // spacing between sections
  }}
>
  {/* Phone Section */}
  <Box>
    <Typography
      variant="h6"
      component="h3"
      sx={{
        fontWeight: 'bold',
        color: '#401A13',
        marginTop: { xs: 2, xl: 3, '2xl': 4 },
        marginBottom: { xs: 1, xl: 1.5, '2xl': 2 },
        fontSize: { xs: '1.1rem', md: '1.25rem', xl: '1.35rem', '2xl': '1.45rem' },
      }}
    >
      Phone:
    </Typography>
    <Typography
      variant="body1"
      color="text.secondary"
      sx={{
        fontSize: { xs: '1rem', md: '1.1rem', xl: '1.2rem', '2xl': '1.3rem' },
        mb: { xs: 0.5, xl: 1, '2xl': 1.5 },
      }}
    >
      +91 6363703837
    </Typography>
    <Typography
      variant="body1"
      color="text.secondary"
      sx={{
        fontSize: { xs: '1rem', md: '1.1rem', xl: '1.2rem', '2xl': '1.3rem' },
        mb: { xs: 2, xl: 3, '2xl': 4 },
      }}
    >
      +91 9141369696
    </Typography>
  </Box>

  {/* Email Section */}
  <Box>
    <Typography
      variant="h6"
      component="h3"
      sx={{
        fontWeight: 'bold',
        color: '#42241C',
        marginTop: { xs: 3, xl: 4, '2xl': 5 },
        marginBottom: { xs: 1, xl: 1.5, '2xl': 2 },
        fontSize: { xs: '1.1rem', md: '1.25rem', xl: '1.35rem', '2xl': '1.45rem' },
      }}
    >
      Email:
    </Typography>
    <Typography
      variant="body1"
      color="text.secondary"
      sx={{
        fontSize: { xs: '1rem', md: '1.1rem', xl: '1.2rem', '2xl': '1.3rem' },
        mb: { xs: 0.5, xl: 1, '2xl': 1.5 },
      }}
    >
      cloffy@hertes.co.in
    </Typography>
  </Box>
</Box>

              <Typography
                variant="h6"
                component="h3"
                sx={{
                  fontWeight: 'bold',
                  color: '#42241C',
                  marginTop: { xs: 3, xl: 4, '2xl': 5 },
                  marginBottom: { xs: 1, xl: 1.5, '2xl': 2 },
                  fontSize: '20px',
                }}
              >
                Address:
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ 
                fontSize: '22px',
                lineHeight: 1.6
              }}>
                
              </Typography>
                  #050C  backyard of Gandhada kote, K. R. Puram, Near Malnad Hospital, Hassan - 573201
              <Typography
                variant="h6"
                component="h3"
                sx={{
                  fontWeight: 'bold',
                  color: '#42241C',
                  marginTop: { xs: 4, xl: 5, '2xl': 6 },
                  marginBottom: { xs: 1, xl: 1.5, '2xl': 2 },
                  fontSize: '20px',
                }}
              >
                Business Hours:
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ 
                fontSize: { xs: '1rem', md: '1.1rem', xl: '1.2rem', '2xl': '1.3rem' },
                mb: { xs: 0.5, xl: 1, '2xl': 1.5 }
              }}>
                Monday - Friday: 7:00 AM - 9:00 PM
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ 
                fontSize: { xs: '1rem', md: '1.1rem', xl: '1.2rem', '2xl': '1.3rem' },
                mb: { xs: 0.5, xl: 1, '2xl': 1.5 }
              }}>
                Saturday - Sunday: 8:00 AM - 8:00 PM
              </Typography>
            </Box>
          </Box>

          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default ContactPage;