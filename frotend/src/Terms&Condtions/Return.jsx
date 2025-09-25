import React from "react";
import { Link } from "react-router-dom";
import "./Return.css"
import MetaData from "../component/layouts/MataData/MataData";
import TermsImage from "../Image/Cricket-wepon/about.png";
const ReturnPolicyPage = () => {
  return (
    <div className="container__0">
      <MetaData title="Return Policy" />
      <div className="image-container">
        <img
          src={TermsImage}
          alt="Background"
        />
        <h1 className="policy-text">RETURN POLICY</h1>
      </div>
      <div className="content-container">
        <p>
          Thank you for choosing our Hydraulics & Pneumatics Equipment Store! We are committed to ensuring your
          complete satisfaction with every industrial equipment purchase. If you are not completely satisfied
          with your hydraulic or pneumatic equipment, we offer a comprehensive return policy of 30 days for most
          standard components and 15 days for specialized industrial systems.
        </p>
        <p>
          To be eligible for a return, hydraulic and pneumatic equipment must be unused, in its original
          packaging, and in the same condition as received. You will need to provide proof of purchase and
          any accompanying technical documentation. Please note that certain items such as custom-fabricated
          hydraulic systems, pneumatic circuits, or equipment modified to specific industrial requirements
          may not be eligible for return unless there is a manufacturing defect or shipping error.
        </p>
        <p>
          If you would like to initiate a return for hydraulic or pneumatic equipment, please contact our
          Industrial Customer Service Department within the specified return period. Our technical support
          team will guide you through the return process, provide proper handling instructions for industrial
          equipment, and supply you with the appropriate return shipping labels and facility address.
        </p>
        <p>
          Once we receive your returned hydraulic or pneumatic equipment and our technical team verifies its
          condition and functionality, we will process the refund to the original payment method used for the
          purchase. Please allow up to 7-10 business days for the refund to be reflected in your account,
          depending on your financial institution.
        </p>
        <p>
          Please note that return shipping costs are the responsibility of the customer for standard returns.
          However, if the return is due to a manufacturing defect, equipment malfunction, or shipping error,
          we will cover all return shipping costs. We strongly recommend using industrial freight services
          or trackable shipping methods to ensure the safe transport of hydraulic and pneumatic equipment.
        </p>
        <p>
          If you have any questions or need further assistance regarding our return policy for hydraulic
          and pneumatic equipment, please feel free to contact our Industrial Customer Service Department.
          Our technical specialists are here to assist you with all your industrial equipment needs!
        </p>
        <h2>Contact Information:</h2>
        <p>
          Industrial Customer Service Department
          <br />
          <span style={{ fontWeight: "500" }}>Email </span>: 
          support@hydraulicspneumatics.com
          <br />
          <span style={{ fontWeight: "500" }}>Technical Support </span>:  1-800-HYDRAULIC (1-800-493-7285)
          <br />
          <span style={{ fontWeight: "500" }}>Phone  </span>:  +1 (555) 123-4567
          <br />
      <span style={{ fontWeight: "500" }}>    Hours of Operation: Monday to Friday, 7:00 AM to 6:00 PM (EST) </span>
        </p>
        <p>
          Please reach out to us if you have any concerns or require technical clarifications regarding our{" "}
          <Link
            to="/policy/return"
            style={{
              textDecoration: "none",
              color: "inherit",
              fontWeight: "500",
            }}
          >
            hydraulic and pneumatic equipment return policy
          </Link>
          . We are committed to providing exceptional industrial customer service and ensuring your complete
          satisfaction with our hydraulic and pneumatic solutions.
        </p>
      </div>
    </div>
  );
};

export default ReturnPolicyPage;
