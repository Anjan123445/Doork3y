import SearchIcon from "@mui/icons-material/Search";
import {
  AppBar,
  Autocomplete,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  Stack,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import doorkeyLogo from "./doorkey copy 1.png";
import topRightImg from "./Vector.png"
import filter from "./filterImg.png"
import  ContactUs from "./contactus" // Add this import at the top
import boyImg from "./image 5.png";
import girlImg from "./image 9.png";
import backgroundImg from "./Group 74.png";

// Data for the entrepreneur profiles
const socialEntrepreneurs = [
  {
    id: 1,
    name: "Name",
    industry: "Industry",
    image: girlImg,
  },
  {
    id: 2,
    name: "Name",
    industry: "Industry",
    image: boyImg,
  },
];

const innovativeEntrepreneurs = [
  {
    id: 3,
    name: "Name",
    industry: "Industry",
    image: boyImg,
  },
  {
    id: 4,
    name: "Name",
    industry: "Industry",
    image: boyImg, // Assuming this is a placeholder, replace with actual image path
    
  },
];

const industrialEntrepreneurs = [
  {
    id: 5,
    name: "Name",
    industry: "Industry",
    image: girlImg,
  },
  {
    id: 6,
    name: "Name",
    industry: "Industry",
    image: boyImg,
  },
];

const navigationItems = ["Home", "Investment", "About Us", "Contact Us"];

const BodyPaints = () => {
  const [searchValue, setSearchValue] = useState("");

  const handleConnect = (entrepreneurId) => {
    console.log('Connecting to entrepreneur ${entrepreneurId}');
  };

  const handleNavigation = (item) => {
    console.log('Navigating to ${item}');
  };

  const renderEntrepreneurCard = (entrepreneur) => (
  <Card
    key={entrepreneur.id}
    sx={{
      width: 366,
      height: 527,
      borderRadius: 2,
      boxShadow: 3,
      backgroundColor: "background.paper",
      position: "relative",
    }}
  >
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        pt: 3,
        pb: 2,
      }}
    >
      <Avatar
        src={entrepreneur.image} // ✅ Use the image from the data
        alt={entrepreneur.name}
        sx={{
          width: 191,
          height: 191,
          border: "1px solid #e0e0e0",
        }}
      />
    </Box>
    <CardContent sx={{ textAlign: "center", px: 3 }}>
      <Typography
        variant="h3"
        sx={{
          fontFamily: "Kadwa, Helvetica, Arial, sans-serif",
          fontSize: "32px",
          fontWeight: 700,
          color: "text.primary",
          mb: 4,
          lineHeight: 1.2,
        }}
      >
        {entrepreneur.name}
        <br />
        {entrepreneur.industry}
      </Typography>
      <Button
        variant="contained"
        onClick={() => handleConnect(entrepreneur.id)}
        sx={{
          backgroundColor: "primary.main",
          color: "common.white",
          borderRadius: "35px",
          px: 4,
          py: 1.5,
          fontSize: "32px",
          fontWeight: 700,
          fontFamily: "Kadwa, Helvetica, Arial, sans-serif",
          textTransform: "none",
          minWidth: 225,
          height: 58,
          "&:hover": {
            backgroundColor: "primary.dark",
          },
        }}
      >
        Connect
      </Button>
    </CardContent>
  </Card>
);


  const renderSection = (title, entrepreneurs) => (
    <Box sx={{ mb: 8 }}>
      <Stack spacing={2} alignItems="center" sx={{ mb: 6 }}>
        <Typography
          variant="h2"
          sx={{
            fontFamily: "Kadwa, Helvetica, Arial, sans-serif",
            fontSize: "48px",
            fontWeight: 700,
            color: "#000000",
            textAlign: "center",
          }}
        >
          {title}
        </Typography>
        <Divider
          sx={{
            width: 545,
            height: 3,
            backgroundColor: "#000000",
            border: "none",
          }}
        />
      </Stack>
      <Grid container spacing={4} justifyContent="center">
        {entrepreneurs.map((entrepreneur) => (
          <Grid item key={entrepreneur.id}>
            {renderEntrepreneurCard(entrepreneur)}
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  return (
    <Box
      sx={{
        backgroundImage: `url(${backgroundImg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100%",
      }}
    >
      {/* Decorative elements */}
     
      

      {/* Header */}
      <AppBar
        position="static"
        sx={{
          backgroundColor: "transparent",
          boxShadow: "none",
          pt: 2,
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 4,
            minHeight: 140,
            position: "relative",
          }}
        >
          {/* Left: Logo */}
          <Box
            component="img"
            src={doorkeyLogo}
            alt="Logo"
            sx={{
              width: 100,
              height: 100,
            }}
          />

          {/* Center: Navigation */}
          <Box
            sx={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              display: "flex",
              justifyContent: "center",
              width: "auto",
            }}
          >
            <Stack direction="row" spacing={4}>
              {navigationItems.map((item) => (
                <Button
                  key={item}
                  onClick={() => handleNavigation(item)}
                  sx={{
                    color: "common.white",
                    fontSize: "15px",
                    fontWeight: 700,
                    fontFamily: "Kadwa, Helvetica, Arial, sans-serif",
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  {item}
                </Button>
              ))}
            </Stack>
          </Box>

          {/* Right: Top-right image */}
          
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Container maxWidth="lg" sx={{ pt: 8, pb: 6 }}>
        <Stack spacing={6} alignItems="center">
          <Typography
            variant="h1"
            sx={{
              fontFamily: "Inter, Helvetica, Arial, sans-serif",
              fontSize: "48px",
              fontWeight: 700,
              color: "#fff8f8",
              textAlign: "center",
            }}
          >
            Browse Connections
          </Typography>

          <Typography
            variant="h5"
            sx={{
              fontFamily: "Inter, Helvetica, Arial, sans-serif",
              fontSize: "24px",
              fontWeight: 600,
              color: "#fffdfd",
              textAlign: "center",
              maxWidth: 560,
              lineHeight: 1.5,
            }}
          >
            Find the right investors, entrepreneurs, and mentors to grow your
            idea.
          </Typography>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box
            sx={{
              width: 678,
              height: 80,
              backgroundColor: "background.paper",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              px: 3,
              boxShadow: 2,
            }}
          >
            <SearchIcon
              sx={{
                fontSize: 40,
                color: "text.secondary",
                mr: 2,
              }}
            />
            <Autocomplete
              options={[]}
              value={searchValue}
              onInputChange={(event, newValue) => setSearchValue(newValue)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  placeholder="Search by name, industry, location..."
                  variant="standard"
                  InputProps={{
                    ...params.InputProps,
                    disableUnderline: true,
                    sx: {
                      fontSize: "21px",
                      fontWeight: 600,
                      color: "text.secondary",
                      fontFamily: "Inter, Helvetica, Arial, sans-serif",
                    },
                  }}
                />
              )}
              popupIcon={null}
              sx={{
                flex: 1,
                "& .MuiAutocomplete-inputRoot": {
                  border: "none",
                  "&:before": { display: "none" },
                  "&:after": { display: "none" },
                },
              }}
            />
          </Box>
          {/* Filter button styled as a rectangle */}
          <Box
            sx={{
              width: 70, // adjust width as needed
              height: 70, // adjust height as needed
              backgroundColor: "background.paper",
              borderRadius: 2,
              boxShadow: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ml: 2,
              cursor: "pointer",
            }}
          >
            <Box
              component="img"
              src={filter}
              alt="Next to search"
              sx={{
                width: 40,
                height: 40,
              }}
            />
          </Box>
        </Box>
        </Stack>
      </Container>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Stack spacing={8}>
          {renderSection("Social Entrepreneurs", socialEntrepreneurs)}
          {renderSection("Innovative Entrepreneurs", innovativeEntrepreneurs)}
          {renderSection("Industrial Entrepreneurs", industrialEntrepreneurs)}
        </Stack>
      </Container>
      {/* ContactUs at the bottom */}
      <ContactUs />
    </Box>
  );
};

export default BodyPaints;