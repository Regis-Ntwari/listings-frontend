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
  SquareFoot,
  Water,
  ElectricBolt,
  Security,
  Landscape,
  Route,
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

const PlotDetailPage = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const plotData = {
    id: 1,
    title: "Prime Residential Plot in Nyarutarama",
    price: 120000,
    location: "Nyarutarama, Kigali",
    area: 800,
    pricePerSqm: 150,
    type: "Residential",
    zoning: "R1",
    topography: "Flat",
    accessRoad: "Paved",
    utilities: {
      water: true,
      electricity: true,
      sewage: true,
      internet: true
    },
    description: "Beautiful flat plot in premium residential area. Perfect for building your dream home with easy access to amenities, schools, and shopping centers.",
    features: [
      "Corner Plot",
      "Clear Title",
      "Surveyed",
      "Fenced",
      "Good Drainage",
      "Street Lighting",
      "Security Patrol",
      "Near Schools"
    ],
    nearbyAmenities: [
      "International School - 1.2km",
      "Shopping Mall - 2.5km",
      "Hospital - 3km",
      "Restaurants - 0.8km",
      "Sports Club - 1.5km"
    ],
    images: [
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800",
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800",
      "https://images.unsplash.com/photo-1571896349842-33c89424de9d?w=800",
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"
    ],
    owner: {
      name: "Grace Uwase",
      phone: "+250 788 555 123",
      email: "grace@landpro.rw",
      type: "Direct Owner"
    }
  };

  useDocumentTitle(`${plotData.title} - Listings`)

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
                {plotData.images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <Box
                      component="img"
                      src={image}
                      alt={`Plot image ${index + 1}`}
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
              {plotData.images.map((image, index) => (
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

          {/* Plot Details */}
          <Grid size={{xs: 12, md: 4}}>
            <Card sx={{ position: 'sticky', top: 100 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h4" fontWeight="bold" gutterBottom color="primary">
                  ${plotData.price.toLocaleString()}
                </Typography>
                <Typography variant="body1" color="text.secondary" gutterBottom>
                  ${plotData.pricePerSqm}/sqm
                </Typography>
                <Typography variant="h5" gutterBottom>
                  {plotData.title}
                </Typography>
                
                <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                  <LocationOn color="primary" />
                  <Typography variant="body1" sx={{ ml: 1 }}>
                    {plotData.location}
                  </Typography>
                </Box>

                <Box display="flex" gap={1} sx={{ mb: 3 }} flexWrap="wrap">
                  <Chip icon={<SquareFoot />} label={`${plotData.area} sqm`} />
                  <Chip label={plotData.type} />
                  <Chip label={plotData.topography} />
                  <Chip label={plotData.accessRoad} />
                </Box>

                <Typography variant="body1" sx={{ mb: 3, opacity: 0.8 }}>
                  {plotData.description}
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

                {/* Contact Owner */}
                <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
                  <Typography variant="h6" gutterBottom>
                    Contact Owner
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="h6">{plotData.owner.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {plotData.owner.type}
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    startIcon={<Phone />}
                    sx={{ mb: 1 }}
                  >
                    {plotData.owner.phone}
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    startIcon={<Email />}
                  >
                    {plotData.owner.email}
                  </Button>
                </Paper>
              </CardContent>
            </Card>
          </Grid>

          {/* Additional Details - All in one row */}
          <Grid size={{xs: 12,}}>
            <Grid container spacing={3}>
              {/* Plot Details */}
              <Grid size={{xs: 12, md: 4}}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Plot Details
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Total Area
                        </Typography>
                        <Typography variant="body1" fontWeight="500">
                          {plotData.area} sqm
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Price per Sqm
                        </Typography>
                        <Typography variant="body1" fontWeight="500">
                          ${plotData.pricePerSqm}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Plot Type
                        </Typography>
                        <Typography variant="body1" fontWeight="500">
                          {plotData.type}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Zoning
                        </Typography>
                        <Typography variant="body1" fontWeight="500">
                          {plotData.zoning}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Topography
                        </Typography>
                        <Typography variant="body1" fontWeight="500">
                          {plotData.topography}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Access Road
                        </Typography>
                        <Typography variant="body1" fontWeight="500">
                          {plotData.accessRoad}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              {/* Utilities */}
              <Grid size={{xs: 12, md: 4}}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Utilities Available
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemIcon>
                          <Water color={plotData.utilities.water ? "primary" : "disabled"} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Water Connection" 
                          secondary={plotData.utilities.water ? "Available" : "Not Available"}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <ElectricBolt color={plotData.utilities.electricity ? "primary" : "disabled"} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Electricity" 
                          secondary={plotData.utilities.electricity ? "Available" : "Not Available"}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <Route color={plotData.utilities.sewage ? "primary" : "disabled"} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Sewage System" 
                          secondary={plotData.utilities.sewage ? "Available" : "Not Available"}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <Security color={plotData.utilities.internet ? "primary" : "disabled"} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Internet" 
                          secondary={plotData.utilities.internet ? "Available" : "Not Available"}
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>

              {/* Features & Amenities */}
              <Grid size={{xs: 12, md: 4}}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Plot Features
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                      {plotData.features.map((feature, index) => (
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

                    <Typography variant="h6" gutterBottom>
                      Nearby Amenities
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      {plotData.nearbyAmenities.map((amenity, index) => (
                        <Typography 
                          key={index} 
                          variant="body2" 
                          sx={{ 
                            display: 'flex', 
                            alignItems: 'center',
                            py: 0.5
                          }}
                        >
                          • {amenity}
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

export default PlotDetailPage;