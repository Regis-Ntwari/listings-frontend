import React from 'react'
import { Box, Button, Container, Typography, Grid, Link, IconButton } from '@mui/material'
import { motion } from "framer-motion"
import { Facebook, Twitter, Instagram, LinkedIn, LocationOn, Phone, Email } from '@mui/icons-material'

export const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                bgcolor: "primary.main",
                color: "white",
                py: 8,
                backgroundImage: "linear-gradient(135deg, #444444 0%, #000000 100%)",
            }}
        >
            <Container maxWidth="lg">
                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <Typography
                        variant="h4"
                        fontWeight="bold"
                        gutterBottom
                        align="center"
                    >
                        Ready to List Your Property?
                    </Typography>
                    <Typography
                        variant="h6"
                        sx={{ mb: 4, opacity: 0.9 }}
                        align="center"
                    >
                        Join thousands of sellers and reach qualified buyers across Rwanda
                    </Typography>
                    <Box display="flex" justifyContent="center">
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            sx={{
                                px: 4,
                                py: 1.5,
                                borderRadius: 3,
                                textTransform: "none",
                                fontWeight: "600",
                                fontSize: "1.1rem",
                            }}
                        >
                            Get Started Today
                        </Button>
                    </Box>
                </motion.div>

                {/* Footer Details Section */}
                <Grid container spacing={4} sx={{ mt: 6 }}>
                    {/* Company Info */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <Typography variant="h6" fontWeight="bold" gutterBottom>
                                PropertyPro Rwanda
                            </Typography>
                            <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
                                Your trusted partner in real estate. We connect buyers and sellers
                                across Rwanda with the most comprehensive property listings and
                                professional services.
                            </Typography>

                            {/* Contact Info */}
                            <Box sx={{ mt: 2 }}>
                                <Box display="flex" alignItems="center" sx={{ mb: 1 }}>
                                    <LocationOn sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                        Kigali Heights, KG 7 Ave, Kigali
                                    </Typography>
                                </Box>
                                <Box display="flex" alignItems="center" sx={{ mb: 1 }}>
                                    <Phone sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                        +250 788 123 456
                                    </Typography>
                                </Box>
                                <Box display="flex" alignItems="center">
                                    <Email sx={{ fontSize: 18, mr: 1, opacity: 0.8 }} />
                                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                        info@propertypro.rw
                                    </Typography>
                                </Box>
                            </Box>
                        </motion.div>
                    </Grid>

                    {/* Quick Links */}
                    <Grid size={{ xs: 12, md: 2 }} >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <Typography variant="h6" fontWeight="bold" gutterBottom>
                                Quick Links
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Link href="#" color="inherit" sx={{ textDecoration: 'none', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    Browse Properties
                                </Link>
                                <Link href="#" color="inherit" sx={{ textDecoration: 'none', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    Sell Property
                                </Link>
                                <Link href="#" color="inherit" sx={{ textDecoration: 'none', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    About Us
                                </Link>
                                <Link href="#" color="inherit" sx={{ textDecoration: 'none', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    Contact
                                </Link>
                                <Link href="#" color="inherit" sx={{ textDecoration: 'none', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    Blog
                                </Link>
                            </Box>
                        </motion.div>
                    </Grid>

                    {/* Services */}
                    <Grid size={{ xs: 12, md: 3 }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <Typography variant="h6" fontWeight="bold" gutterBottom>
                                Our Services
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                    Property Valuation
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                    Real Estate Consulting
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                    Property Management
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                    Legal Assistance
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                    Mortgage Advisory
                                </Typography>
                            </Box>
                        </motion.div>
                    </Grid>

                    {/* Social Media & Newsletter */}
                    <Grid size={{ xs: 12, md: 3 }} >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            <Typography variant="h6" fontWeight="bold" gutterBottom>
                                Connect With Us
                            </Typography>

                            {/* Social Media Icons */}
                            <Box sx={{ mb: 3 }}>
                                <IconButton sx={{ color: 'white', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    <Facebook />
                                </IconButton>
                                <IconButton sx={{ color: 'white', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    <Twitter />
                                </IconButton>
                                <IconButton sx={{ color: 'white', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    <Instagram />
                                </IconButton>
                                <IconButton sx={{ color: 'white', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    <LinkedIn />
                                </IconButton>
                            </Box>


                        </motion.div>
                    </Grid>
                </Grid>

                {/* Bottom Bar */}
                <Box
                    sx={{
                        borderTop: '1px solid rgba(255,255,255,0.2)',
                        mt: 4,
                        pt: 3,
                        textAlign: 'center'
                    }}
                >
                    <Typography variant="body2" sx={{ opacity: 0.7 }}>
                        © {new Date().getFullYear()} PropertyPro Rwanda. All rights reserved. |
                        <Link href="#" color="inherit" sx={{ textDecoration: 'none', ml: 1, opacity: 0.7 }}>
                            Privacy Policy
                        </Link> |
                        <Link href="#" color="inherit" sx={{ textDecoration: 'none', opacity: 0.7 }}>
                            Terms of Service
                        </Link>
                    </Typography>
                </Box>
            </Container>
        </Box>
    )
}