import React, { useState } from "react";
import {
    Box,
    Button,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    CardMedia,
    TextField,
    IconButton,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    Chip,
    Stack,
    AppBar,
    Toolbar,
    InputAdornment,
    CardActions,
    useTheme,
    useMediaQuery,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import FilterListIcon from "@mui/icons-material/FilterList";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import BedIcon from "@mui/icons-material/Bed";
import BathtubIcon from "@mui/icons-material/Bathtub";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import { motion, AnimatePresence } from "framer-motion";
import { Footer } from "../../components/footer";
import { useNavigate } from "react-router-dom";
import { useDocumentTitle } from "../../hooks/use_document_title";

export default function Home() {
    const [category, setCategory] = useState("all");
    const [type, setType] = useState("all");
    const [search, setSearch] = useState("");
    const [priceRange, setPriceRange] = useState("all");
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const [showFilters, setShowFilters] = useState(false);

    const listings = [
        {
            id: 1,
            title: "Modern House in Kigali",
            location: "Kicukiro",
            price: "RWF 120,000,000",
            category: "house",
            type: "sale",
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
            details: "3 Bedrooms • 2 Bathrooms",
            bedrooms: 3,
            bathrooms: 2,
            area: "250 m²",
            featured: true,
        },
        {
            id: 2,
            title: "Luxury Car - Toyota Prado",
            location: "Gasabo",
            price: "RWF 60,000,000",
            category: "car",
            type: "rent",
            image: "https://images.unsplash.com/photo-1613859492095-85d9944f09f6",
            details: "2021 Model • 30,000km",
            featured: true,
        },
        {
            id: 3,
            title: "Residential Plot in Bugesera",
            location: "Bugesera",
            price: "RWF 25,000,000",
            category: "plot",
            type: "sale",
            image: "https://images.unsplash.com/photo-1569239591652-6cc3025b07fa",
            details: "25x30m • Titled",
            area: "750 m²",
            featured: false,
        },
        {
            id: 4,
            title: "2 Bedroom Apartment",
            location: "Remera",
            price: "RWF 350,000 / month",
            category: "house",
            type: "rent",
            image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
            details: "Fully Furnished",
            bedrooms: 2,
            bathrooms: 1,
            area: "120 m²",
            featured: false,
        },
        {
            id: 5,
            title: "Commercial Space in City Center",
            location: "Nyarugenge",
            price: "RWF 80,000,000",
            category: "plot",
            type: "sale",
            image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
            details: "Prime Location • Parking",
            area: "400 m²",
            featured: true,
        },
        {
            id: 6,
            title: "Family SUV - Toyota RAV4",
            location: "Kicukiro",
            price: "RWF 35,000,000",
            category: "car",
            type: "sale",
            image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982",
            details: "2019 Model • 45,000km",
            featured: false,
        },
    ];

    const filteredListings = listings.filter(
        (item) =>
            (category === "all" || item.category === category) &&
            (type === "all" || item.type === type) &&
            item.location.toLowerCase().includes(search.toLowerCase())
    );

    const clearFilters = () => {
        setCategory("all");
        setType("all");
        setPriceRange("all");
        setSearch("");
    };

    useDocumentTitle(`Home - Listings`);

    const FilterSection = () => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Box
                sx={{
                    p: 3,
                    bgcolor: "white",
                    borderRadius: 3,
                    boxShadow: 2,
                    mb: 4,
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <FilterListIcon sx={{ mr: 1, color: "primary.main" }} />
                    <Typography variant="h6" fontWeight="600">
                        Filters
                    </Typography>
                    <Button
                        size="small"
                        onClick={clearFilters}
                        sx={{ ml: "auto", textTransform: "none" }}
                    >
                        Clear All
                    </Button>
                </Box>

                <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Category</InputLabel>
                            <Select
                                value={category}
                                label="Category"
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <MenuItem value="all">All Categories</MenuItem>
                                <MenuItem value="house">Houses</MenuItem>
                                <MenuItem value="car">Cars</MenuItem>
                                <MenuItem value="plot">Plots</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid size={{ xs: 12 }} >
                        <FormControl fullWidth size="small">
                            <InputLabel>Type</InputLabel>
                            <Select
                                value={type}
                                label="Type"
                                onChange={(e) => setType(e.target.value)}
                            >
                                <MenuItem value="all">All Types</MenuItem>
                                <MenuItem value="sale">For Sale</MenuItem>
                                <MenuItem value="rent">For Rent</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid size={{ xs: 12 }} >
                        <FormControl fullWidth size="small">
                            <InputLabel>Price Range</InputLabel>
                            <Select
                                value={priceRange}
                                label="Price Range"
                                onChange={(e) => setPriceRange(e.target.value)}
                            >
                                <MenuItem value="all">Any Price</MenuItem>
                                <MenuItem value="low">Under RWF 30M</MenuItem>
                                <MenuItem value="medium">RWF 30M - 80M</MenuItem>
                                <MenuItem value="high">Over RWF 80M</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>

                {/* Active Filters Chips */}
                <Stack direction="row" spacing={1} sx={{ mt: 2, flexWrap: "wrap", gap: 1 }}>
                    {category !== "all" && (
                        <Chip
                            label={`Category: ${category}`}
                            onDelete={() => setCategory("all")}
                            size="small"
                            color="primary"
                            variant="outlined"
                        />
                    )}
                    {type !== "all" && (
                        <Chip
                            label={`Type: ${type}`}
                            onDelete={() => setType("all")}
                            size="small"
                            color="primary"
                            variant="outlined"
                        />
                    )}
                    {priceRange !== "all" && (
                        <Chip
                            label={`Price: ${priceRange}`}
                            onDelete={() => setPriceRange("all")}
                            size="small"
                            color="primary"
                            variant="outlined"
                        />
                    )}
                    {search && (
                        <Chip
                            label={`Search: ${search}`}
                            onDelete={() => setSearch("")}
                            size="small"
                            color="primary"
                            variant="outlined"
                        />
                    )}
                </Stack>
            </Box>
        </motion.div>
    );

    const navigate = useNavigate();

    return (
        <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", overflowX: "hidden" }}>
            {/* Hero Section */}
            <Box
                sx={{
                    position: "relative",
                    bgcolor: "#000",
                    color: "white",
                    py: { xs: 6, md: 12 },
                    textAlign: "center",
                    backgroundImage:
                        "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundAttachment: "fixed",
                }}
            >
                <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <Typography
                            variant="h2"
                            fontWeight="bold"
                            gutterBottom
                            sx={{
                                fontSize: { xs: "2.5rem", md: "3.5rem" },
                                background: "linear-gradient(45deg, #fff 30%, #f0f0f0 90%)",
                                backgroundClip: "text",
                                WebkitBackgroundClip: "text",
                                color: "transparent",
                            }}
                        >
                            Find Your Perfect Property in Rwanda
                        </Typography>
                        <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, maxWidth: 600, mx: "auto" }}>
                            Discover verified listings for land, houses, and cars across Rwanda
                        </Typography>
                    </motion.div>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                maxWidth: 600,
                                mx: "auto",
                                bgcolor: "white",
                                borderRadius: 3,
                                overflow: "hidden",
                                boxShadow: 6,
                            }}
                        >
                            <TextField
                                fullWidth
                                placeholder="Search by location..."
                                variant="outlined"
                                size="medium"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                sx={{
                                    "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                                }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon color="primary" />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                            <Button
                                variant="contained"
                                size="large"
                                sx={{
                                    borderRadius: 2,
                                    px: 4,
                                    textTransform: "none",
                                    fontWeight: "600",
                                }}
                            >
                                Search
                            </Button>
                        </Box>
                    </motion.div>
                </Container>
            </Box>

            {/* Main Content */}
            <Container maxWidth="lg" sx={{ py: 6 }}>
                {/* Mobile Filter Toggle */}
                {isMobile && (
                    <Box sx={{ mb: 3 }}>
                        <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<FilterListIcon />}
                            onClick={() => setShowFilters(!showFilters)}
                            sx={{ py: 1.5 }}
                        >
                            {showFilters ? "Hide Filters" : "Show Filters"}
                        </Button>
                    </Box>
                )}

                {/* Filters and Listings Grid */}
                <Box sx={{ display: "flex", gap: 4, flexDirection: { xs: "column", md: "row" } }}>
                    {/* Filters Sidebar - Desktop */}
                    {!isMobile && (
                        <Box sx={{ width: 280, flexShrink: 0 }}>
                            <FilterSection />
                        </Box>
                    )}

                    {/* Mobile Filters */}
                    {isMobile && showFilters && <FilterSection />}

                    {/* Listings */}
                    <Box sx={{ flex: 1 }}>
                        {/* Results Header */}
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
                            <Typography variant="h5" fontWeight="600">
                                {filteredListings.length} Properties Found
                            </Typography>
                            <FormControl size="small" sx={{ minWidth: 120 }}>
                                <Select value="recent" sx={{ bgcolor: "white" }}>
                                    <MenuItem value="recent">Most Recent</MenuItem>
                                    <MenuItem value="price-low">Price: Low to High</MenuItem>
                                    <MenuItem value="price-high">Price: High to Low</MenuItem>
                                    <MenuItem value="featured">Featured</MenuItem>
                                </Select>
                            </FormControl>
                        </Box>

                        {/* Listings Grid */}
                        {filteredListings.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5 }}
                            >
                                <Box
                                    sx={{
                                        textAlign: "center",
                                        py: 8,
                                        bgcolor: "white",
                                        borderRadius: 3,
                                        boxShadow: 1,
                                    }}
                                >
                                    <Typography variant="h6" color="text.secondary" gutterBottom>
                                        No listings found
                                    </Typography>
                                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                                        Try adjusting your filters or search terms
                                    </Typography>
                                    <Button variant="outlined" onClick={clearFilters}>
                                        Clear All Filters
                                    </Button>
                                </Box>
                            </motion.div>
                        ) : (
                            <Grid container spacing={3}>
                                <AnimatePresence>
                                    {filteredListings.map((item, index) => (
                                        <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={item.id}>
                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                                whileHover={{ y: -5 }}
                                                style={{ height: "100%" }}
                                            >
                                                <Card
                                                    sx={{
                                                        height: "100%",
                                                        borderRadius: 3,
                                                        overflow: "hidden",
                                                        boxShadow: 3,
                                                        transition: "all 0.3s ease",
                                                        "&:hover": {
                                                            boxShadow: 6,
                                                        },
                                                    }}
                                                >
                                                    <Box sx={{ position: "relative" }}>
                                                        <CardMedia
                                                            component="img"
                                                            height="200"
                                                            image={item.image}
                                                            alt={item.title}
                                                            sx={{ objectFit: "cover" }}
                                                        />
                                                        {item.featured && (
                                                            <Chip
                                                                label="Featured"
                                                                color="primary"
                                                                size="small"
                                                                sx={{
                                                                    position: "absolute",
                                                                    top: 12,
                                                                    left: 12,
                                                                    fontWeight: "600",
                                                                }}
                                                            />
                                                        )}
                                                        <Chip
                                                            label={item.type === "rent" ? "For Rent" : "For Sale"}
                                                            color={item.type === "rent" ? "secondary" : "success"}
                                                            size="small"
                                                            sx={{
                                                                position: "absolute",
                                                                top: 12,
                                                                right: 12,
                                                                fontWeight: "600",
                                                            }}
                                                        />
                                                    </Box>

                                                    <CardContent sx={{ p: 3 }}>
                                                        <Typography variant="h6" fontWeight="600" gutterBottom>
                                                            {item.title}
                                                        </Typography>

                                                        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                                                            <LocationOnIcon
                                                                sx={{ fontSize: 18, color: "text.secondary", mr: 0.5 }}
                                                            />
                                                            <Typography variant="body2" color="text.secondary">
                                                                {item.location}
                                                            </Typography>
                                                        </Box>

                                                        {/* Property Features */}
                                                        {(item.bedrooms || item.bathrooms || item.area) && (
                                                            <Box
                                                                sx={{
                                                                    display: "flex",
                                                                    gap: 2,
                                                                    mb: 2,
                                                                    flexWrap: "wrap",
                                                                }}
                                                            >
                                                                {item.bedrooms && (
                                                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                                                        <BedIcon sx={{ fontSize: 18, mr: 0.5, color: "text.secondary" }} />
                                                                        <Typography variant="body2" color="text.secondary">
                                                                            {item.bedrooms}
                                                                        </Typography>
                                                                    </Box>
                                                                )}
                                                                {item.bathrooms && (
                                                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                                                        <BathtubIcon sx={{ fontSize: 18, mr: 0.5, color: "text.secondary" }} />
                                                                        <Typography variant="body2" color="text.secondary">
                                                                            {item.bathrooms}
                                                                        </Typography>
                                                                    </Box>
                                                                )}
                                                                {item.area && (
                                                                    <Box sx={{ display: "flex", alignItems: "center" }}>
                                                                        <SquareFootIcon sx={{ fontSize: 18, mr: 0.5, color: "text.secondary" }} />
                                                                        <Typography variant="body2" color="text.secondary">
                                                                            {item.area}
                                                                        </Typography>
                                                                    </Box>
                                                                )}
                                                            </Box>
                                                        )}

                                                        <Typography
                                                            variant="body2"
                                                            color="text.secondary"
                                                            sx={{ mb: 2 }}
                                                        >
                                                            {item.details}
                                                        </Typography>

                                                        <Typography
                                                            variant="h6"
                                                            color="primary"
                                                            fontWeight="700"
                                                            sx={{ mb: 2 }}
                                                        >
                                                            {item.price}
                                                        </Typography>
                                                    </CardContent>

                                                    <CardActions sx={{ p: 3, pt: 0 }}>
                                                        <Button
                                                            fullWidth
                                                            variant="contained"
                                                            onClick={() => item.category == 'car' ? navigate(`/car/${item.id}`) : item.category == 'plot' ? navigate(`/plot/${item.id}`) : navigate(`/house/${item.id}`)}
                                                            endIcon={<ArrowForwardIcon />}
                                                            sx={{
                                                                borderRadius: 2,
                                                                py: 1,
                                                                textTransform: "none",
                                                                fontWeight: "600",
                                                            }}
                                                        >
                                                            View Details
                                                        </Button>
                                                    </CardActions>
                                                </Card>
                                            </motion.div>
                                        </Grid>
                                    ))}
                                </AnimatePresence>
                            </Grid>
                        )}
                    </Box>
                </Box>
            </Container>

            {/* footer */}
            <Footer />
        </Box>
    );
}