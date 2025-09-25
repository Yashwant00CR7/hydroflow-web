import React from "react";
import {
  Divider,
  Typography,
  Box,
  Button,
  TextField,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import { useAlert } from "react-alert";
import { useHistory } from "react-router-dom";
import { makeStyles } from "@mui/styles";
import MetaData from "../component/layouts/MataData/MataData";

const useStyles = makeStyles((theme) => ({
  root_contactus: {
    padding: "8rem 0",
    backgroundColor: "white",
    width: "100%",
    overflow: "hidden",
  },
  contact_Container_contactus: {
    width: "70%",
    margin: "0 auto",
  },
  title_contact_us: {
    color: "#414141",
    fontWeight: 600,
    textAlign: "center",
    paddingBottom: "2rem",
    [theme.breakpoints.down("md")]: {
      fontSize: "35px",
    },
    [theme.breakpoints.down("sm")]: {
      fontSize: "14px ",
      width: "30%",
    },
  },
  helpTitle_contact_contact_us: {
    width: "90%",
    marginTop: "3rem",
    marginBottom: "1rem",
  },
  helpTitle_contact_us: {
    fontSize: "18px",
    fontWeight: 600,
    color: "#0F4C81",
  },
  para_contact: {
    paddingBottom: "3rem",
    lineHeight: "2.2",
    fontSize: "14px",
    color: "#6b6b6b",
    [theme.breakpoints.down("md")]: {
      fontSize: "12px",
      paddingBottom: "1rem",
      width : "100%"
    }
  },
  para2: {
    fontSize: "14px",
    color: "#6b6b6b",
    fontWeight: 500,
  },
  address_contacts: {
    fontSize: "14px",
    color: "#6b6b6b",
    lineHeight: "2.2",
    paddingBottom: "3rem",
  },
  buttonGroup: {
    display: "flex",
    gap: "1rem",
    marginBottom: "4rem",
    [theme.breakpoints.down("sm")]: {
      flexDirection: "column",
    },
  },
  supportButton: {
    backgroundColor: "#0F4C81 !important",
    color: "white !important",
    padding: "12px 24px !important",
    borderRadius: "8px !important",
    textTransform: "none !important",
    fontWeight: "600 !important",
    '&:hover': {
      backgroundColor: "#083A66 !important",
    },
  },
  callButton: {
    backgroundColor: "#F59E0B !important",
    color: "white !important",
    padding: "12px 24px !important",
    borderRadius: "8px !important",
    textTransform: "none !important",
    fontWeight: "600 !important",
    '&:hover': {
      backgroundColor: "#D97706 !important",
    },
  },
  divider_contact: {
    width: "100%",
    backgroundColor: "#0F4C81 !important",
    height: "2px !important",
    marginBottom: "3rem !important",
  },
  lableText_contact: {
    paddingBottom: "1rem",
    fontSize: "12px",
    fontWeight: 600,
    color: "#0F4C81",
  },
  formField_contact: {
    width: "100% !important",
    marginBottom: "2rem !important",
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      "& fieldset": {
        borderColor: "#E5E7EB",
      },
      "&:hover fieldset": {
        borderColor: "#0F4C81",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#0F4C81",
        borderWidth: "2px",
      },
    },
  },
  SelectOption_contact: {
    marginBottom: "2rem",
  },
  menu_contact: {
    "& .MuiPaper-root": {
      backgroundColor: "white",
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
      borderRadius: "8px",
    },
    "& .MuiMenuItem-root": {
      color: "#374151",
      fontSize: "14px",
      "&:hover": {
        backgroundColor: "#F3F4F6",
      },
      "&.Mui-selected": {
        backgroundColor: "#0F4C81",
        color: "white",
        "&:hover": {
          backgroundColor: "#083A66",
        },
      },
    },
  },
  submitButtons: {
    backgroundColor: "#0F4C81 !important",
    color: "white !important",
    padding: "12px 32px !important",
    borderRadius: "8px !important",
    textTransform: "none !important",
    fontWeight: "600 !important",
    fontSize: "16px !important",
    marginTop: "1rem !important",
    '&:hover': {
      backgroundColor: "#083A66 !important",
    },
  },
}));

const ContactForm = () => {
  const classes = useStyles();
  const alert = useAlert();
  const history = useHistory();

  const handleCall = () => {
    window.location.href = "tel:1-800-HYDRAULIC";
  };

  return (
    <Box className={classes.root_contactus}>
      <MetaData title="Contact Us - Hydraulics & Pneumatics Equipment Store" />
      
      <div className={classes.contact_Container_contactus}>
        <Typography variant="h2" className={classes.title_contact_us}>
          Contact Us
        </Typography>

        <Divider className={classes.divider_contact} />

        <Typography variant="h4" className={classes.helpTitle_contact_us}>
          Need Help?
        </Typography>

        <Typography variant="body2" className={classes.para_contact}>
          We have technical support chat available, look for the chat icon in the lower right
          hand corner of this page. For immediate technical assistance with hydraulic or pneumatic
          equipment, call our industrial support hotline at{" "}
          <strong
            style={{
              textDecoration: "underline",
              cursor: "pointer",
            }}
            onClick={handleCall}
          >
            1-800-HYDRAULIC
          </strong>
          .
        </Typography>

        <Typography variant="body2" className={classes.para_contact}>
          <span className={classes.para2}>7:00 AM - 6:00 PM EST Monday-Friday</span>
          <br />
          <span className={classes.para2}>8:00 AM - 4:00 PM EST Saturday</span>
          <br />
          <span className={classes.para2}>Closed Sunday (Emergency Support Available)</span>
        </Typography>

        <Typography variant="body2" className={classes.para_contact}>
          Need assistance outside these hours? Fill out our technical support form below, and
          our industrial equipment specialists will be in touch within 24 hours.
        </Typography>

        <Typography variant="body2" className={classes.address_contacts}>
          <span style={{ fontWeight: "500", paddingBottom: "0.5rem" }}>
            Hydraulics & Pneumatics Equipment Store, LLC
          </span>
          <br />
          456 Industrial Boulevard
          <br />
          Manufacturing District, TX 75201
          <br />
          United States
        </Typography>

        <div className={classes.buttonGroup}>
          <a href="#issue-select" style={{ textDecoration: "none" }}>
            <Button variant="contained" className={classes.supportButton}>
              Technical Support Form
            </Button>
          </a>

          <Button
            variant="contained"
            className={classes.callButton}
            onClick={handleCall}
          >
            Call Now
          </Button>
        </div>

        <Divider className={classes.divider_contact} />

        <div id="issue-select">
          <Typography variant="h4" className={classes.helpTitle_contact_us}>
            Technical Support Form
          </Typography>

          <form>
            <div className={classes.SelectOption_contact}>
              <Typography variant="body2" className={classes.lableText_contact}>
                ISSUE TYPE *
              </Typography>
              <FormControl className={classes.formField_contact}>
                <Select
                  displayEmpty
                  placeholder="Select Issue Type *"
                  MenuProps={{
                    className: classes.menu_contact,
                  }}
                  sx={{
                    "& .MuiSelect-select": {
                      color: "#374151",
                    },
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#E5E7EB",
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#0F4C81",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#0F4C81",
                      borderWidth: "2px",
                    },
                  }}
                >
                  <MenuItem value="" disabled>
                    Select Issue Type *
                  </MenuItem>
                  <MenuItem value="equipment-failure">Equipment Failure</MenuItem>
                  <MenuItem value="installation-support">Installation Support</MenuItem>
                  <MenuItem value="maintenance-inquiry">Maintenance Inquiry</MenuItem>
                  <MenuItem value="parts-replacement">Parts & Replacement</MenuItem>
                  <MenuItem value="technical-specifications">Technical Specifications</MenuItem>
                  <MenuItem value="warranty-claim">Warranty Claim</MenuItem>
                  <MenuItem value="training-request">Training Request</MenuItem>
                  <MenuItem value="custom-solution">Custom Solution Inquiry</MenuItem>
                  <MenuItem value="emergency-repair">Emergency Repair</MenuItem>
                  <MenuItem value="general-inquiry">General Inquiry</MenuItem>
                </Select>
              </FormControl>
            </div>

            <div className={classes.SelectOption_contact}>
              <Typography variant="body2" className={classes.lableText_contact}>
                FIRST NAME *
              </Typography>
              <FormControl className={classes.formField_contact}>
                <TextField
                  variant="outlined"
                  placeholder="Enter Your First Name *"
                />
              </FormControl>
            </div>

            <div className={classes.SelectOption_contact}>
              <Typography variant="body2" className={classes.lableText_contact}>
                LAST NAME *
              </Typography>
              <FormControl className={classes.formField_contact}>
                <TextField
                  variant="outlined"
                  placeholder="Enter Your Last Name *"
                />
              </FormControl>
            </div>

            <div className={classes.SelectOption_contact}>
              <Typography variant="body2" className={classes.lableText_contact}>
                EMAIL ADDRESS *
              </Typography>
              <FormControl className={classes.formField_contact}>
                <TextField
                  variant="outlined"
                  placeholder="Enter Your Email Address *"
                />
              </FormControl>
            </div>

            <div className={classes.SelectOption_contact}>
              <Typography variant="body2" className={classes.lableText_contact}>
                PHONE NUMBER
              </Typography>
              <FormControl className={classes.formField_contact}>
                <TextField
                  variant="outlined"
                  placeholder="Enter Your Phone Number"
                />
              </FormControl>
            </div>

            <div className={classes.SelectOption_contact}>
              <Typography variant="body2" className={classes.lableText_contact}>
                COMPANY/ORGANIZATION
              </Typography>
              <FormControl className={classes.formField_contact}>
                <TextField
                  variant="outlined"
                  placeholder="Enter Your Company/Organization"
                />
              </FormControl>
            </div>

            <div className={classes.SelectOption_contact}>
              <Typography variant="body2" className={classes.lableText_contact}>
                EQUIPMENT MODEL/PART NUMBER
              </Typography>
              <FormControl className={classes.formField_contact}>
                <TextField
                  variant="outlined"
                  placeholder="Enter Equipment Model or Part Number"
                />
              </FormControl>
            </div>

            <div className={classes.SelectOption_contact}>
              <Typography variant="body2" className={classes.lableText_contact}>
                MESSAGE *
              </Typography>
              <FormControl className={classes.formField_contact}>
                <TextField
                  id="message-textarea"
                  multiline
                  rows={6}
                  variant="outlined"
                  placeholder="Describe your technical issue or inquiry in detail. Include any error messages, operating conditions, or specific symptoms you're experiencing."
                />
              </FormControl>
            </div>
            
            <Button
              type="submit"
              variant="contained"
              className={classes.submitButtons}
            >
              Submit Technical Support Request
            </Button>
          </form>
        </div>
      </div>
    </Box>
  );
};

export default ContactForm;