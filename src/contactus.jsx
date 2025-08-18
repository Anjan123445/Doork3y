import LinkedIn from "@mui/icons-material/LinkedIn";
import Twitter from "@mui/icons-material/Twitter";
import {
  Box,
  Button,
  Divider,
  Grid,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

const formData = [
  { label: "Full name", name: "fullName", type: "text" },
  { label: "Company", name: "company", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Address", name: "address", type: "text" },
];

const footerLinks = [
  { text: "About", column: "left" },
  { text: "Careers", column: "left" },
  { text: "Press", column: "left" },  



  { text: "Privacy Policy", column: "right" },
  { text: "Terms Of Service", column: "right" },
  { text: "Cookie Policy", column: "right" },
];

const ContactUs = () => {
  const [formValues, setFormValues] = useState({
    fullName: "",
    company: "",
    email: "",
    address: "",
    note: "",
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formValues);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
         "linear-gradient(180deg, rgba(9,71,205,1) 0%, rgba(4,27,75,1) 100%)",

        p: 4,
        color: "white", // Make all text white by default
      }}
    >
     <Box sx={{ maxWidth: 1818, mx: "auto", mt: 15 }}>
  <Grid container spacing={4} alignItems="flex-start">
    <Grid item xs={12} md={6}>
      <Stack spacing={4} sx={{ px: 4 }}>
        <Typography
          variant="h1"
          sx={{
            fontFamily: "Inter",
            fontWeight: 300,
            color: "white",
            fontSize: "64px",
            textAlign: "center",
            lineHeight: 1.2,
          }}
        >
          CONTACT US
        </Typography>
        <Typography
          sx={{
            fontFamily: "Inter",
            fontWeight: 500,
            color: "white",
            fontSize: "20px",
            maxWidth: 412,
          }}
        >
          Some fluff about please reach out to us and stuff
        </Typography>
        <Stack direction="row" spacing={2}>
          <LinkedIn
            sx={{
              fontSize: 58,
              color: "white",
              cursor: "pointer",
            }}
          />
          <Twitter
            sx={{
              fontSize: 48,
              color: "white",
              cursor: "pointer",
            }}
          />
        </Stack>
      </Stack>
    </Grid>
  


          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                backgroundColor: "white",
                borderRadius: "48px",
                p: 4,
                mx:20,
                my: 0,
                maxWidth: 600,
                height:650,
                boxShadow: 3,
                
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "Inter",
                  fontWeight: 600,
                  color: "#0c44b8", // Use a dark color for visibility on white
                  fontSize: "40px",
                  textAlign: "center",
                  mb: 4,
                  lineHeight: 1.2,
                }}
              >
                GET IN TOUCH WITH US!
              </Typography>
              <Stack spacing={3}>
                <Grid container spacing={2}>
                  {formData.slice(0, 2).map((field) => (
                    <Grid item xs={6} key={field.name}>
                      <TextField
                        fullWidth
                        label={field.label}
                        name={field.name}
                        type={field.type}
                        value={formValues[field.name]}
                        onChange={handleInputChange}
                        InputLabelProps={{ style: { color: "black" } }}
                        InputProps={{ style: { color: "black" } }}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            backgroundColor: "rgba(255,255,255,0.08)", // subtle, or use transparent
                            borderRadius: "11px",
                            "& fieldset": {
                              borderColor: "#28569c",
                              
                            },
                          },
                          "& .MuiInputLabel-root": {
                            fontFamily: "Inter",
                            fontWeight: 300,
                            color: "black",
                            fontSize: "20px",
                            
                          },
                          input: { color: "black" },
                        }}
                      />
                    </Grid>
                  ))}
                </Grid>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      name="email"
                      type="email"
                      value={formValues.email}
                      onChange={handleInputChange}
                      InputLabelProps={{ style: { color: "black" } }}
                      InputProps={{ style: { color: "white" } }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          backgroundColor: "rgba(255,255,255,0.08)",
                          borderRadius: "11px",
                          "& fieldset": {
                            borderColor: "#28569c",
                          },
                        },
                        "& .MuiInputLabel-root": {
                          fontFamily: "Inter",
                          fontWeight: 300,
                          color: "white",
                          fontSize: "20px",
                        },
                        input: { color: "black" },
                      }}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <Box />
                  </Grid>
                </Grid>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={formValues.address}
                  onChange={handleInputChange}
                  InputLabelProps={{ style: { color: "black" } }}
                  InputProps={{ style: { color: "white" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "rgba(255,255,255,0.08)",
                      borderRadius: "11px",
                      "& fieldset": {
                        borderColor: "#28569c",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      fontFamily: "Inter",
                      fontWeight: 300,
                      color: "white",
                      fontSize: "20px",
                    },
                    input: { color: "black" },
                  }}
                />
                <TextField
                  fullWidth
                  label="Note"
                  name="note"
                  multiline
                  rows={4}
                  value={formValues.note}
                  onChange={handleInputChange}
                  InputLabelProps={{ style: { color: "black" } }}
                  InputProps={{ style: { color: "black" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "rgba(255,255,255,0.08)",
                      borderRadius: "11px",
                      "& fieldset": {
                        borderColor: "#28569c",
                      },
                    },
                    "& .MuiInputLabel-root": {
                      fontFamily: "Inter",
                      fontWeight: 300,
                      color: "white",
                      fontSize: "20px",
                    },
                    input: { color: "black" },
                  }}
                />
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  sx={{
                    backgroundColor: "#06235d",
                    borderRadius: "16px",
                    width: 179,
                    height: 32,
                    fontFamily: "Inter",
                    fontWeight: 700,
                    fontSize: "14px",
                    textTransform: "none",
                    "&:hover": {
                      backgroundColor: "#04193d",
                    },
                  }}
                >
                  SEND MESSAGE
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
        <Divider
          sx={{
            my: 6,
            borderColor: "white",
            borderWidth: 1,
          }}
        />
        <Box
          component="footer"
          sx={{
            
            width: "100%",
            position: "relative",
            maxWidth:"1223px",
            height:"300px",
            
            backgroundcolour:
              "transparent",
            p: 4,
            mx:2,
            my:4,
            color: "white",
          }}
        >
          <Box sx={{ maxWidth: 1818, mx: "auto" }}>
            <Grid container spacing={80} justifyContent={"flex-start"}>
              <Grid item xs={10}>
                <Stack spacing={2}>
                  {footerLinks
                    .filter((link) => link.column === "left")
                    .map((link) => (
                      <Link
                        key={link.text}
                        href="#"
                        sx={{
                          fontFamily: "Inter",
                          fontWeight: 300,
                          color: "#f6fff4",
                          fontSize: "32px",
                          textDecoration: "none",
                          lineHeight: "100px",
                          "&:hover": {
                            textDecoration: "underline",
                          },
                        }}
                      >
                        {link.text}
                      </Link>
                    ))}
                </Stack>
              </Grid>
              <Grid item xs={10}>
                <Stack spacing={2} justifyContent={"flex-end"}>
                  {footerLinks
                    .filter((link) => link.column === "right")
                    .map((link) => (
                      <Link
                        key={link.text}
                        href="#"
                        sx={{
                          fontFamily: "Inter",
                          fontWeight: 300,
                          color: "#f6fff4",
                          fontSize: "32px",
                          textDecoration: "none",
                          lineHeight: "100px",
                          "&:hover": {
                            textDecoration: "underline",
                          },
                        }}
                      >
                        {link.text}
                      </Link>
                    ))}
                </Stack>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ContactUs;   