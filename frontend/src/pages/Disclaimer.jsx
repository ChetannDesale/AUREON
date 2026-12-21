import React from 'react';
import '../styles/info-pages.css';

const Disclaimer = () => {
  return (
    <div className="info-page info-document">
      <section className="info-hero info-document-hero">
        <span className="info-eyebrow">IMPORTANT INFORMATION</span>
        <h1>Disclaimer</h1>
        <p>
          Please read this disclaimer to understand the
          purpose and limitations of the AUREON platform.
        </p>
      </section>

      <section className="info-document-content">
        <p className="info-document-intro">
          AUREON is a full-stack e-commerce demonstration
          project developed for educational, learning, and
          portfolio purposes. It showcases the features and
          workflows commonly found in modern online shopping
          applications.
        </p>

        <article className="info-document-section">
          <h2>1. Demo Products and Information</h2>
          <p>
            Product names, descriptions, images, prices,
            categories, and stock information displayed on
            this platform are provided for demonstration
            purposes. They should not be considered verified
            information about real products or offers.
          </p>
        </article>

        <article className="info-document-section">
          <h2>2. Orders and Payments</h2>
          <p>
            Shopping cart, checkout, order management, and
            payment-related features demonstrate e-commerce
            application workflows. AUREON does not offer
            actual retail purchases or guarantee order
            fulfilment.
          </p>
          <p>
            Do not enter real payment details or sensitive
            financial information while exploring this demo.
          </p>
        </article>

        <article className="info-document-section">
          <h2>3. Account and User Information</h2>
          <p>
            Registration, login, and account features are
            included to demonstrate application functionality.
            Please avoid using passwords or personal
            information that you use on other services.
          </p>
        </article>

        <article className="info-document-section">
          <h2>4. External Links</h2>
          <p>
            This platform may contain links to external
            websites or services. Those websites operate
            independently, and AUREON does not control their
            content, availability, or privacy practices.
          </p>
        </article>

        <article className="info-document-section">
          <h2>5. Accuracy and Availability</h2>
          <p>
            The platform is provided as a demonstration.
            Features, content, and displayed information may
            change during development. We do not guarantee
            uninterrupted availability or error-free operation.
          </p>
        </article>

        <div className="info-document-callout">
          <h2>Project Transparency</h2>
          <p>
            AUREON is not currently presented as a live
            commercial retail business. Its purpose is to
            demonstrate full-stack web development concepts
            and e-commerce functionality.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Disclaimer;