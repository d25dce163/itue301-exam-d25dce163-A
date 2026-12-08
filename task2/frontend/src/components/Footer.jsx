import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container fgrid">
        <div>
          <div className="brand light"><span className="logo-mark"><i /></span><span>Swift<b>Parcel</b></span></div>
          <p>Reliable parcel booking and live tracking for individuals and businesses.</p>
        </div>
        <div><h4>Company</h4><Link to="/">Home</Link><Link to="/book">Book Parcel</Link><Link to="/track">Track Parcel</Link></div>
        <div><h4>Services</h4><span>Standard delivery</span><span>Express delivery</span><span>Hub-to-door tracking</span></div>
        <div><h4>Contact</h4><span>support@swiftparcel.in</span><span>+91 90000 00000</span><span>Vadodara, Gujarat</span></div>
      </div>
      <div className="container fbar">© {new Date().getFullYear()} SwiftParcel. All rights reserved.</div>
    </footer>
  );
}
