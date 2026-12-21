import React from 'react';
import '../styles/info-pages.css';

const ReturnPolicy = () => {
  return (
    <div className="info-page info-document">
      <section className="info-hero info-document-hero">
        <span className="info-eyebrow">CUSTOMER INFORMATION</span>
        <h1>Return & Refund Policy</h1>
        <p>
          Information about returns, refunds, and order
          processing on the AUREON demonstration platform.
        </p>
      </section>

      <section className="info-document-content">
        <p className="info-document-intro">
          AUREON is an educational and portfolio-based
          e-commerce demonstration project. It is designed
          to showcase online shopping workflows rather than
          operate as a real retail business.
        </p>

        <article className="info-document-section">
          <h2>1. No Actual Product Sales</h2>
          <p>
            Products displayed on AUREON are intended for
            demonstration purposes. The platform does not
            currently offer actual product purchases,
            physical deliveries, or commercial order
            fulfilment.
          </p>
        </article>

        <article className="info-document-section">
          <h2>2. Returns and Exchanges</h2>
          <p>
            Since AUREON is not operating as a live retail
            store, physical product returns and exchanges
            are not currently applicable.
          </p>
        </article>

        <article className="info-document-section">
          <h2>3. Refunds and Cancellations</h2>
          <p>
            No actual retail payments or commercial
            transactions are offered through this demo.
            Therefore, this project does not provide a
            real-world refund or cancellation service.
          </p>
          <p>
            Any payment-related or order-related screens
            should be treated as demonstrations of
            application functionality.
          </p>
        </article>

        <article className="info-document-section">
          <h2>4. Shipping and Delivery</h2>
          <p>
            AUREON does not currently arrange physical
            shipping, delivery, or shipment tracking.
            Any delivery-related information displayed
            within the application is for demonstration
            purposes only.
          </p>
        </article>

        <div className="info-document-callout">
          <h2>Future Policy Updates</h2>
          <p>
            If AUREON is developed into a live commercial
            platform in the future, appropriate return,
            refund, cancellation, and shipping policies
            will be published before accepting actual
            customer orders.
          </p>
        </div>
      </section>
    </div>
  );
};

export default ReturnPolicy;