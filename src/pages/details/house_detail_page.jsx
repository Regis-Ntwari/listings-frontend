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
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  AppBar,
  Toolbar,
} from '@mui/material';
import {
  LocationOn,
  Bed,
  Bathtub,
  SquareFoot,
  Garage,
  Favorite,
  Share,
  Phone,
  Email,
  Wifi,
  AcUnit,
  LocalLaundryService,
  Pets,
  SmokingRooms,
  ArrowBack,
  Home,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Footer } from '../../components/footer';
import { useDocumentTitle } from '../../hooks/use_document_title';

const HouseDetailPage = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const houseData = {
    id: 1,
    title: "Modern Luxury Villa in Kigali Heights",
    price: 450000,
    location: "KG 7 Ave, Kigali",
    type: "Villa",
    bedrooms: 4,
    bathrooms: 3,
    area: 320,
    yearBuilt: 2020,
    parking: 2,
    description: "Stunning modern villa with panoramic city views. Features high-end finishes, smart home technology, and luxurious amenities. Perfect for families seeking comfort and style in prime location.",
    features: [
      "Swimming Pool",
      "Garden",
      "Security System",
      "Smart Home",
      "Fully Furnished",
      "Maid's Room",
      "Walk-in Closets",
      "Home Office"
    ],
    amenities: [
      { icon: <Wifi />, name: "High-speed Internet" },
      { icon: <AcUnit />, name: "Central A/C" },
      { icon: <LocalLaundryService />, name: "Laundry" },
      { icon: <Pets />, name: "Pet Friendly" },
    ],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800"
    ],
    agent: {
      name: "Alice Mugisha",
      phone: "+250 788 123 456",
      email: "alice@propertypro.rw",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150"
    }
  };

  useDocumentTitle(`${houseData.title} - Listings`)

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
                {houseData.images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <Box
                      component="img"
                      src={image}
                      alt={`House image ${index + 1}`}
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
              {houseData.images.map((image, index) => (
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

          {/* Property Details */}
          <Grid size={{xs: 12, md: 4}}>
            <Card sx={{ position: 'sticky', top: 100 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h4" fontWeight="bold" gutterBottom color="primary">
                  ${houseData.price.toLocaleString()}
                </Typography>
                <Typography variant="h5" gutterBottom>
                  {houseData.title}
                </Typography>
                
                <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                  <LocationOn color="primary" />
                  <Typography variant="body1" sx={{ ml: 1 }}>
                    {houseData.location}
                  </Typography>
                </Box>

                <Box display="flex" gap={1} sx={{ mb: 3 }}>
                  <Chip icon={<Bed />} label={`${houseData.bedrooms} Bed`} />
                  <Chip icon={<Bathtub />} label={`${houseData.bathrooms} Bath`} />
                  <Chip icon={<SquareFoot />} label={`${houseData.area} sqm`} />
                  <Chip icon={<Garage />} label={`${houseData.parking} Parking`} />
                </Box>

                <Typography variant="body1" sx={{ mb: 3, opacity: 0.8 }}>
                  {houseData.description}
                </Typography>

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

                {/* Contact Agent */}
                <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
                  <Typography variant="h6" gutterBottom>
                    Contact Agent
                  </Typography>
                  <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                    <Box
                      component="img"
                      src={houseData.agent.image}
                      alt={houseData.agent.name}
                      sx={{
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        mr: 2
                      }}
                    />
                    <Box>
                      <Typography variant="h6">{houseData.agent.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Certified Agent
                      </Typography>
                    </Box>
                  </Box>
                  <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    startIcon={<Phone />}
                    sx={{ mb: 1 }}
                  >
                    {houseData.agent.phone}
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    startIcon={<Email />}
                  >
                    {houseData.agent.email}
                  </Button>
                </Paper>
              </CardContent>
            </Card>
          </Grid>

          {/* Additional Details - All in one row */}
          <Grid size={{xs: 12, md: 12}}>
            <Grid container spacing={3}>
              {/* Features - Each feature on its own row */}
              <Grid size={{xs: 12, md: 4}}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Features
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      {houseData.features.map((feature, index) => (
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

              {/* Amenities */}
              <Grid size={{xs: 12, md: 4}}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Amenities
                    </Typography>
                    <List dense>
                      {houseData.amenities.map((amenity, index) => (
                        <ListItem key={index}>
                          <ListItemIcon sx={{ minWidth: 40 }}>
                            {amenity.icon}
                          </ListItemIcon>
                          <ListItemText primary={amenity.name} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>

              {/* Property Details */}
              <Grid size={{xs: 12, md: 4}}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Property Details
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Property Type
                        </Typography>
                        <Typography variant="body1" fontWeight="500">
                          {houseData.type}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Year Built
                        </Typography>
                        <Typography variant="body1" fontWeight="500">
                          {houseData.yearBuilt}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Area
                        </Typography>
                        <Typography variant="body1" fontWeight="500">
                          {houseData.area} sqm
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Parking
                        </Typography>
                        <Typography variant="body1" fontWeight="500">
                          {houseData.parking} spaces
                        </Typography>
                      </Box>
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

export default HouseDetailPage;