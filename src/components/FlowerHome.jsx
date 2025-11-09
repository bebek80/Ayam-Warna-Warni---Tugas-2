import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Container, Card, CardContent, CardMedia, Rating, Box, Chip, Button, ThemeProvider, createTheme, CssBaseline, IconButton, Badge, Grid, Link } from '@mui/material';
import { ShoppingCart, Home, Email, Phone, LocationOn, Instagram } from '@mui/icons-material';
import '../styles/FlowerHome.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#b6bb79',
    },
    secondary: {
      main: '#f9d0ce',
    },
    background: {
      default: '#ffffff',
      paper: '#fff'
    },
  },
  typography: {
    fontFamily: '"Playfair Display", "Roboto", "Helvetica", "Arial", sans-serif',
    h2: {
      fontWeight: 700,
      fontSize: '3.5rem',
      '@media (max-width:768px)': {
        fontSize: '2.5rem',
      },
      '@media (max-width:480px)': {
        fontSize: '2rem',
      },
    },
    h3: {
      fontWeight: 700,
      fontSize: '2.5rem',
      '@media (max-width:768px)': {
        fontSize: '2rem',
      },
      '@media (max-width:480px)': {
        fontSize: '1.8rem',
      },
    },
    h4: {
      fontWeight: 700,
      fontSize: '2rem',
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.3rem',
    },
    body1: {
      fontSize: '1.1rem',
    },
    body2: {
      fontSize: '1rem',
    },
  },
});

const FlowerHome = () => {
  const [flowers, setFlowers] = useState([]);
  const [filteredFlowers, setFilteredFlowers] = useState([]);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [cartItems, setCartItems] = useState(0);

  const categories = ['ALL', 'POPULAR', 'EXOTIC', 'ICONIC', 'SEASONAL'];

  const flowerData = [
    {
      id: 1,
      name: "Red Rose",
      meaning: "Cinta dan gairah - Bunga mawar merah melambangkan cinta yang mendalam dan gairah yang membara.",
      image: "https://images.unsplash.com/photo-1654073324811-9cdb5b51c422?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHJlZCUyMHJvc2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      category: ["POPULAR", "ICONIC"],
      rating: 4.8
    },
    {
      id: 2,
      name: "White Lily",
      meaning: "Kemurnian dan kedamaian - Lily putih sering dikaitkan dengan kesucian dan ketenangan jiwa.",
      image: "https://images.unsplash.com/photo-1674784708710-0f03d1868ed3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2hpdGUlMjBsaWx5fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      category: ["POPULAR"],
      rating: 4.6
    },
    {
      id: 3,
      name: "Sunflower",
      meaning: "Kebahagiaan dan kesetiaan - Bunga matahari selalu mengikuti matahari, melambangkan kesetiaan dan energi positif.",
      image: "https://plus.unsplash.com/premium_photo-1676316254977-33bd065509b9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njl8fHN1bmZsb3dlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      category: ["POPULAR", "SEASONAL"],
      rating: 4.7
    },
    {
      id: 4,
      name: "Orchid",
      meaning: "Kecantikan dan keanggunan - Anggrek melambangkan keindahan, kemewahan, dan kekuatan.",
      image: "https://images.unsplash.com/photo-1611820135074-e2d0e3e92322?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG9yY2hpZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      category: ["EXOTIC"],
      rating: 4.9
    },
    {
      id: 5,
      name: "Tulip",
      meaning: "Cinta sempurna - Tulip merah melambangkan cinta yang sempurna dan abadi.",
      image: "https://images.unsplash.com/photo-1569215249429-dddd4c8eb4e9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fHR1bGlwfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      category: ["POPULAR", "SEASONAL"],
      rating: 4.5
    },
    {
      id: 6,
      name: "Daisy",
      meaning: "Kemurnian dan Kepolosan - Daisy dikenal dengan kesetiaan dan cinta yang murni.",
      image: "https://images.unsplash.com/photo-1592382727970-dac5d6a9a521?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZGFpc3l8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      category: ["POPULAR"],
      rating: 4.4
    },
    {
      id: 7,
      name: "Lotus",
      meaning: "Kesucian dan Pencerahan - Lotus melambangkan pencerahan dan kebangkitan dengan penuh kedamaian dan kebaikan.",
      image: "https://plus.unsplash.com/premium_photo-1669042404473-8e75edb9d0d7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bG90dXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      category: ["EXOTIC", "ICONIC"],
      rating: 4.3
    },
    {
      id: 8,
      name: "Cherry Blossom",
      meaning: "Keindahan hidup yang sementara - Sakura mengingatkan kita akan keindahan dan kesementaraan kehidupan.",
      image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hlcnJ5JTIwYmxvc3NvbXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      category: ["ICONIC", "SEASONAL"],
      rating: 4.8
    }
  ];

  useEffect(() => {
    const normalizedData = flowerData.map(flower => ({
      ...flower,
      category: Array.isArray(flower.category) ? flower.category : [flower.category]
    }));
    setFlowers(normalizedData);
    setFilteredFlowers(normalizedData);
  }, []);

  const handleFilter = (category) => {
    setActiveFilter(category);
    if (category === 'ALL') {
      setFilteredFlowers(flowerData);
    } else {
      const filtered = flowerData.filter(flower => flower.category.includes(category));
      setFilteredFlowers(filtered);
    }
  };

  const handleHomeClick = () => {
    setActiveFilter('ALL');
    setFilteredFlowers(flowerData)
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCartClick = () => {
    alert(`Anda memiliki ${cartItems} item di keranjang!`);
  };

  const handleBuyNow = (flowerName) => {
    setCartItems(prev => prev + 1);
    alert(`${flowerName} telah ditambahkan ke keranjang!`);
  };

  const renderFlowerList = () => {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {filteredFlowers.map((flower) => (
          <Card
            key={flower.id}
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              transition: 'transform 0.2s',
              minHeight: '280px',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: 4
              }
            }}
          >
            <CardMedia
              component="img"
              sx={{
                width: { xs: '100%', md: '300px' },
                height: { xs: '200px', md: 'auto' },
                objectFit: 'cover'
              }}
              image={flower.image}
              alt={flower.name}
            />
            <CardContent sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              p: 4
            }}>
              <Box>
                <Typography
                  variant="h4"
                  component="h3"
                  sx={{
                    fontWeight: 'bold',
                    color: '#b6bb79',
                    mb: 2
                  }}
                >
                  {flower.name}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 3, lineHeight: 1.6 }}
                >
                  {flower.meaning}
                </Typography>
              </Box>

              <Box sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 3
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Rating
                    name={`rating-${flower.id}`}
                    value={flower.rating}
                    precision={0.1}
                    readOnly
                    size="large"
                    sx={{ fontSize: '2rem' }}
                  />
                  <Typography variant="h6" sx={{ ml: 2, color: 'text.secondary' }}>
                    ({flower.rating.toFixed(1)})
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  startIcon={<ShoppingCart />}
                  onClick={() => handleBuyNow(flower.name)}
                  sx={{
                    backgroundColor: '#f9d0ce',
                    color: 'black',
                    '&:hover': {
                      backgroundColor: '#e8c0be',
                    },
                    fontWeight: 'bold',
                    minWidth: '180px',
                    height: '50px',
                    fontSize: '1.1rem'
                  }}
                >
                  BUY NOW
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="flower-home">
        <AppBar position="static" sx={{
          backgroundColor: '#b6bb79',
          height: '113px',
          justifyContent: 'center',
          boxShadow: 2,
          position: 'fixed',
          zIndex: 2
        }}>
          <Toolbar sx={{
            minHeight: '113px !important',
            padding: '0 24px !important'
          }}>
            <Typography variant="h3" component="div" sx={{
              flexGrow: 1,
              fontWeight: 'bold',
              fontSize: { xs: '1.8rem', md: '2.5rem' },
              letterSpacing: '0.2em'
            }}>
              F L E U R I S T E
            </Typography>
            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 3
            }}>
              <IconButton
                color="inherit"
                onClick={handleHomeClick}
                sx={{
                  fontSize: '3rem',
                  padding: '12px',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    transform: 'scale(1.1)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                <Home fontSize="inherit" />
              </IconButton>
              <IconButton
                color="inherit"
                onClick={handleCartClick}
                sx={{
                  fontSize: '3rem',
                  padding: '12px',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    transform: 'scale(1.1)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                <Badge
                  badgeContent={cartItems}
                  color="secondary"
                  sx={{
                    '& .MuiBadge-badge': {
                      fontSize: '1rem',
                      height: '28px',
                      minWidth: '28px',
                      borderRadius: '14px',
                      backgroundColor: '#f9d0ce',
                      color: 'black',
                      fontWeight: 'bold'
                    }
                  }}
                >
                  <ShoppingCart fontSize="inherit" />
                </Badge>
              </IconButton>
            </Box>
          </Toolbar>
        </AppBar>

        <Box sx={{ pt: '113px' }}>
          <Box
            className="hero-section"
            sx={{
              backgroundImage: `url('https://images.unsplash.com/photo-1708804107729-d6005754f846?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzA1fHxmbG93ZXIlMjB3aXRoJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              height: '100vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
              }
            }}
          >
            <Container maxWidth="lg" sx={{
              position: 'relative',
              zIndex: 1,
              textAlign: 'right',
              marginRight: { xs: 2, md: 4, lg: 8 },
            }}>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  color: '#b6bb79',
                  fontWeight: 'bold',
                  mb: 3,
                  textAlign: 'right',
                  fontSize: '1.7cm'
                }}
              >
                Say it with blooms, not just words.
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  color: '#b6bb79',
                  lineHeight: 1.6,
                  textAlign: 'right',
                  marginLeft: 'auto',
                  fontSize: '0.75cm',
                }}
              >
                Make memories last with perfect blooms. Flowers make every reason more special.
              </Typography>
            </Container>
          </Box>

          <Container maxWidth="xl" sx={{ py: 6, position: 'relative', zIndex: 1 }}>
            <Box sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 2,
              mb: 6,
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              <Typography variant="h5" sx={{ mr: 3, fontWeight: 'bold', color: '#b6bb79' }}>
                FILTER:
              </Typography>
              {categories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  clickable
                  onClick={() => handleFilter(category)}
                  variant={activeFilter === category ? "filled" : "outlined"}
                  sx={{
                    backgroundColor: activeFilter === category ? '#b6bb79' : 'rgba(255, 255, 255, 0.9)',
                    color: activeFilter === category ? 'white' : '#b6bb79',
                    borderColor: '#b6bb79',
                    borderWidth: '2px',
                    '&:hover': {
                      backgroundColor: '#b6bb79',
                      color: 'white',
                    },
                    fontWeight: 'bold',
                    fontSize: '1.1rem',
                    height: '48px',
                    padding: '12px 16px'
                  }}
                />
              ))}
            </Box>
            {renderFlowerList()}
          </Container>
        </Box>

        <Box
          component="footer"
          sx={{
            backgroundColor: '#b6bb79',
            color: 'white',
            py: 2,
            borderTop: '3px solid #f9d0ce',
          }}
        >
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
                  Kontak Kami
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Email sx={{ mr: 2, fontSize: '1.5rem', color: '#f9d0ce' }} />
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                      Email
                    </Typography>
                    <Link 
                      href="mailto:hello@fleuriste.com" 
                      color="inherit" 
                      sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                    >
                      hello@fleuriste.com
                    </Link>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Phone sx={{ mr: 2, fontSize: '1.5rem', color: '#f9d0ce' }} />
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                      Telepon
                    </Typography>
                    <Link 
                      href="tel:+6281234567891" 
                      color="inherit" 
                      sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                    >
                      +62 8123 4567 891
                    </Link>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Instagram sx={{ mr: 2, fontSize: '1.5rem', color: '#f9d0ce' }} />
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                      Instagram
                    </Typography>
                    <Link 
                      href="https://instagram.com/fleuriste" 
                      color="inherit" 
                      target="_blank"
                      rel="noopener"
                      sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                    >
                      @fleuriste
                    </Link>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                  <LocationOn sx={{ mr: 2, fontSize: '1.5rem', color: '#f9d0ce', mt: 0.5 }} />
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                      Alamat
                    </Typography>
                    <Typography variant="body2">
                      Jl. Lalalala<br />
                      Medan<br />
                      Indonesia
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
                  Tentang Fleuriste
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.6 }}>
                  Fleuriste adalah toko bunga premium yang menghadirkan keindahan dan makna 
                  melalui setiap rangkaian bunga. Kami berkomitmen untuk memberikan pengalaman 
                  terbaik dalam setiap pesanan.
                </Typography>
                <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                  "Where flowers are our inspiration to create lasting memories"
                </Typography>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </div>
    </ThemeProvider>
  );
};

export default FlowerHome;