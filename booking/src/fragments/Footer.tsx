import React from 'react';

const Footer = ({ customButton }: { customButton?: React.ReactNode }) => {
  return (
    <footer className="p-4 text-center border-t">
      <p>&copy; 2026 My Dashboard. All rights reserved.</p>
      {customButton && <div className="mt-4">{customButton}</div>}
    </footer>
  );
};

export default Footer;
