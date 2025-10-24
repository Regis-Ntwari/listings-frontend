import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Chip,
  Card,
  CardContent,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  AppBar,
  Toolbar,
} from '@mui/material';
import {
  LocationOn,
  Favorite,
  Share,
  Phone,
  Email,
  Speed,
  LocalGasStation,
  People,
  Settings,
  Security,
  MusicNote,
  ArrowBack,
  Home,
} from '@mui/icons-material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Footer } from '../../components/footer';
import { useDocumentTitle } from '../../hooks/use_document_title';

const CarDetailPage = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const carData = {
    id: 1,
    title: "2023 Toyota Land Cruiser V8",
    price: 85000,
    location: "Kigali, Rwanda",
    make: "Toyota",
    model: "Land Cruiser",
    year: 2023,
    mileage: 15000,
    fuelType: "Diesel",
    transmission: "Automatic",
    color: "White",
    features: [
      "Leather Seats",
      "Sunroof",
      "Navigation System",
      "Backup Camera",
      "Bluetooth",
      "Keyless Entry",
      "Climate Control",
      "Third Row Seating"
    ],
    specifications: {
      engine: "4.5L V8 Diesel",
      horsepower: 362,
      torque: "650 Nm",
      acceleration: "6.6s 0-100km/h",
      topSpeed: "210 km/h",
      fuelConsumption: "9.2L/100km",
      seating: 7,
      doors: 5
    },
    images: [
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800"
    ],
    seller: {
      name: "David Nshuti",
      phone: "+250 788 987 654",
      email: "david@autopro.rw",
      rating: 4.8,
      reviews: 127
    }
  };

  useDocumentTitle(`${carData.title} - Listings`)

  return (
    <Box>
      {/* Navigation Bar */}
      <AppBar 
        position="sticky" 
        sx={{ 
          bgcolor: 'white', 
          color: 'text.primary',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}
      >
        <Toolbar>
          <Button
            startIcon={<ArrowBack />}
            sx={{
              color: 'primary.main',
              fontWeight: '600',
              textTransform: 'none',
              '&:hover': {
                bgcolor: 'primary.50'
              }
            }}
            onClick={() => window.history.back()}
          >
            Back
          </Button>
          
          <Box sx={{ flexGrow: 1 }} />
          
          <Button
            startIcon={<Home />}
            sx={{
              color: 'primary.main',
              fontWeight: '600',
              textTransform: 'none',
              '&:hover': {
                bgcolor: 'primary.50'
              }
            }}
            onClick={() => window.location.href = '/'}
          >
            Home
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          {/* Image Gallery */}
          <Grid size={{xs: 12, md: 8}}>
            <Card sx={{ mb: 2 }}>
              <Swiper
                spaceBetween={10}
                navigation={true}
                pagination={{ clickable: true }}
                thumbs={{ swiper: thumbsSwiper }}
                modules={[Navigation, Pagination, Thumbs]}
                style={{ height: 500 }}
              >
                {carData.images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <Box
                      component="img"
                      src={image}
                      alt={`Car image ${index + 1}`}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </Card>

            {/* Thumbnail Gallery */}
            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={10}
              slidesPerView={4}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[Thumbs]}
              style={{ height: 100 }}
            >
              {carData.images.map((image, index) => (
                <SwiperSlide key={index}>
                  <Box
                    component="img"
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      cursor: 'pointer',
                      borderRadius: 1
                    }}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </Grid>

          {/* Car Details */}
          <Grid size={{xs: 12, md: 4}}>
            <Card sx={{ position: 'sticky', top: 100 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h4" fontWeight="bold" gutterBottom color="primary">
                  ${carData.price.toLocaleString()}
                </Typography>
                <Typography variant="h5" gutterBottom>
                  {carData.title}
                </Typography>
                
                <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                  <LocationOn color="primary" />
                  <Typography variant="body1" sx={{ ml: 1 }}>
                    {carData.location}
                  </Typography>
                </Box>

                <Box display="flex" gap={1} sx={{ mb: 3 }} flexWrap="wrap">
                  <Chip label={`${carData.year}`} />
                  <Chip label={`${carData.mileage.toLocaleString()} km`} />
                  <Chip label={carData.fuelType} />
                  <Chip label={carData.transmission} />
                </Box>

                <Box display="flex" gap={1} sx={{ mb: 3 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    startIcon={<Favorite />}
                  >
                    Save
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    startIcon={<Share />}
                  >
                    Share
                  </Button>
                </Box>

                {/* Contact Seller */}
                <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
                  <Typography variant="h6" gutterBottom>
                    Contact Seller
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="h6">{carData.seller.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      ⭐ {carData.seller.rating} ({carData.seller.reviews} reviews)
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    startIcon={<Phone />}
                    sx={{ mb: 1 }}
                  >
                    {carData.seller.phone}
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    startIcon={<Email />}
                  >
                    {carData.seller.email}
                  </Button>
                </Paper>
              </CardContent>
            </Card>
          </Grid>

          {/* Additional Details */}
          <Grid size={{xs: 12, md: 8}}>
            <Grid container spacing={3}>
              {/* Specifications */}
              <Grid size={{xs: 12, md: 6}}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Technical Specifications
                    </Typography>
                    <TableContainer>
                      <Table>
                        <TableBody>
                          <TableRow>
                            <TableCell>Engine</TableCell>
                            <TableCell>{carData.specifications.engine}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Horsepower</TableCell>
                            <TableCell>{carData.specifications.horsepower} HP</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Torque</TableCell>
                            <TableCell>{carData.specifications.torque}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Acceleration</TableCell>
                            <TableCell>{carData.specifications.acceleration}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Top Speed</TableCell>
                            <TableCell>{carData.specifications.topSpeed}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Fuel Consumption</TableCell>
                            <TableCell>{carData.specifications.fuelConsumption}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Seating Capacity</TableCell>
                            <TableCell>{carData.specifications.seating} people</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Doors</TableCell>
                            <TableCell>{carData.specifications.doors}</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </CardContent>
                </Card>
              </Grid>

              {/* Features - Moved to the right of specifications */}
              <Grid size={{xs: 12, md: 6}}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Features & Options
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      {carData.features.map((feature, index) => (
                        <Typography 
                          key={index} 
                          variant="body2" 
                          sx={{ 
                            display: 'flex', 
                            alignItems: 'center',
                            py: 0.5
                          }}
                        >
                          • {feature}
                        </Typography>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
      <Footer/>
    </Box>
  );
};

export default CarDetailPage;