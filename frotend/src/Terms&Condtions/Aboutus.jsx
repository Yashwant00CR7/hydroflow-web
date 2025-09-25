import React from "react";
import { Typography, Container, Grid, Button } from "@mui/material";
import { makeStyles } from "@mui/styles";
import MetaData from "../component/layouts/MataData/MataData";
import TermsImage from "../Image/Cricket-wepon/about.png";
import { Link } from "react-router-dom";
const useStyles = makeStyles((theme) => ({
  about_us: {
    paddingTop: "8rem",
    paddingBottom: "4rem",
    backgroundColor: "white !important",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },

  container_12: {
    padding: "2rem",
    textAlign: "center",

    backgroundColor: "white !important",
    maxWidth: "100%",
  },
  image_about: {
    width: "100%",
    height: "auto",
    marginTop: "3rem",
    marginBottom: "2rem",
  },
  title_about: {
    color: "#414141",
    fontSize: "14px",
    padding: "2rem 1rem 2rem",
    fontFamily: "Roboto",
    fontWeight: "500 !important",
  },
  heading12_about: {
    fontSize: "1rem",
    padding: "2rem 1rem 2rem",
    fontWeight: "400 !important",
    color: "#414141",
    textAlign: "center",
  },
  introText_about: {
    maxWidth: "800px",

    lineHeight: "1.5",
    margin: "1.5rem 0",
    color: "#292929",
    fontSize: "1.2rem",
    fontWeight: "400 !important",
    textAlign: "justify",
    padding: "0.8rem 1rem",
  },
  infoText_about: {
    lineHeight: "1.5",
    margin: "2rem 0",
    color: "#292929",
    fontSize: "1rem",
    fontWeight: "400 !important",
    textAlign: "justify",
    padding: "0.8rem 1rem",
  },
  buttonContainer_about: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "1rem 0",
    width: "100%",
    marginTop: "1rem",
  },
  button1_about: {
    background: "linear-gradient(to right, #0F4C81, #1A6BAD) !important",
    color: "white !important",
    width: "fit-content !important",
    padding: "0.8rem 2rem !important",
    marginLeft: "3.3rem !important",
    borderRadius: "4px !important",
    fontWeight: "700 !important",
    textTransform: "uppercase !important",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2) !important",
    transition: "all 0.3s ease !important",
    "&:hover": {
      background: "linear-gradient(to right, #F59E0B, #F7B643) !important",
      color: "white !important",
      transform: "translateY(-2px) !important",
      boxShadow: "0 4px 8px rgba(0,0,0,0.15) !important",
    },
  },
  button2_about: {
    background: "linear-gradient(to right, #0F4C81, #1A6BAD) !important",
    color: "white !important",
    width: "fit-content !important",
    padding: "0.8rem 2rem !important",
    marginLeft: "1.3rem !important",
    borderRadius: "4px !important",
    fontWeight: "700 !important",
    textTransform: "uppercase !important",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2) !important",
    transition: "all 0.3s ease !important",
    "&:hover": {
      background: "linear-gradient(to right, #F59E0B, #F7B643) !important",
      color: "white !important",
      transform: "translateY(-2px) !important",
      boxShadow: "0 4px 8px rgba(0,0,0,0.15) !important",
    },
  },
}));

const About_UsPage = () => {
  const classes = useStyles();

  return (
    <>
      <div className={classes.about_us}>
        <MetaData title={"About Us"} />
        <Container className={classes.container_12}>
          <Grid container spacing={4} justifyContent="center">
            <Grid item xs={12} sm={6}>
              <img
                src={TermsImage}
                alt="Sabari Hydro Pneumatics"
                className={classes.image_about}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography
                variant="h2"
                component="h1"
                className={classes.title_about}
              >
                About Us
              </Typography>
              <Typography variant="body1" className={classes.introText_about}>
                Welcome to Sabari Hydro Pneumatics – your trusted destination for 
                high-quality hydraulics and pneumatics solutions. From precision 
                hydraulic hoses and fittings to advanced pneumatic valves and 
                compressors, we provide the components that keep your operations 
                running smoothly.
              </Typography>
              <Typography variant="body1" className={classes.introText_about}>
                Our mission is simple: to deliver durable, reliable, and 
                cost-effective fluid power solutions for industries worldwide. 
                Whether you're in manufacturing, construction, automotive, 
                agriculture, or heavy machinery, we're here to power your performance 
                with cutting-edge hydraulic and pneumatic technologies.
              </Typography>
            </Grid>
          </Grid>
        </Container>
        <Container className={classes.container_12}>
          <Typography
            variant="h3"
            component="h1"
            className={classes.heading12_about}
          >
            Who We Are
          </Typography>
          <Typography variant="body1" className={classes.infoText_about}>
            Sabari Hydro Pneumatics is dedicated to providing comprehensive 
            fluid power solutions to industries worldwide. We specialize in 
            hydraulic and pneumatic components including pumps, cylinders, 
            valves, filters, hoses, fittings, air compressors, and precision 
            control systems. Our commitment to quality, safety, and technical 
            excellence has established us as a trusted partner in the industrial sector.
          </Typography>
          <Typography variant="body1" className={classes.infoText_about}>
            With extensive experience in fluid power technology, we serve 
            diverse industries including manufacturing, construction, automotive, 
            agriculture, and heavy machinery. We take pride in offering genuine, 
            high-performance components that are rigorously tested and certified 
            for industrial applications. Our team of technical experts works 
            closely with leading manufacturers to ensure superior quality and reliability.
          </Typography>
          <Typography variant="body1" className={classes.infoText_about}>
            At Sabari Hydro Pneumatics, we believe in building long-term partnerships 
            with our customers. We provide comprehensive technical support, fast 
            delivery, and exceptional customer service. Our commitment extends beyond 
            just supplying components – we're your trusted advisors in optimizing 
            fluid power systems for maximum efficiency and performance.
          </Typography>
        </Container>
        <Container className={classes.container_12}>
          <Typography
            variant="h3"
            component="h1"
            className={classes.heading12_about}
          >
            Our Mission
          </Typography>
          <Typography variant="body1" className={classes.infoText_about}>
            Our mission at Sabari Hydro Pneumatics is to provide reliable, 
            high-performance hydraulic and pneumatic solutions that drive 
            industrial success. We are committed to delivering cost-effective 
            fluid power components that enhance operational efficiency, reduce 
            downtime, and improve overall system performance across all 
            industrial applications.
          </Typography>
          <Typography variant="body1" className={classes.infoText_about}>
            We continuously innovate and expand our product portfolio to meet 
            the evolving demands of modern industry. From precision hydraulic 
            pumps and cylinders to advanced pneumatic control systems, every 
            component undergoes strict quality testing and certification. We 
            believe that reliable fluid power solutions are essential for 
            industrial progress, and we're committed to being your trusted 
            partner in achieving operational excellence.
          </Typography>

          <div className={classes.buttonContainer_about}>
            <Link
              to="/products"
              style={{ textDecoration: "none", color: "none" }}
            >
              <Button variant="contained" className={classes.button1_about}>
                Our Products
              </Button>
            </Link>
            <Link
              to="/contact"
              style={{ textDecoration: "none", color: "none" }}
            >
              <Button variant="contained" className={classes.button2_about}>
                Contact Us
              </Button>
            </Link>
          </div>
        </Container>
      </div>
    </>
  );
};

export default About_UsPage;
