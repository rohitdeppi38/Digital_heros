import Image from 'next/image';
import Link from 'next/link';
import { Heart, Users, Globe } from 'lucide-react';
import './CharityShowcase.css';

export default function CharityShowcase() {
  return (
    <section className="charity-showcase py-20">
      <div className="container showcase-grid">
        <div className="showcase-content">
          <div className="badge-impact">
            <Heart size={14} fill="currentColor" />
            <span>Featured Partner</span>
          </div>
          <h2 className="section-title text-left">Real Impact. <br />Real Heroes.</h2>
          <p className="showcase-text">
            Digital Heroes partners with global organizations to turn every golf game into a force for good. 
            Choose where your subscription goes.
          </p>
          
          <div className="impact-cards">
            <div className="impact-card glass small">
              <Users className="text-primary" />
              <div>
                <h4>50k+</h4>
                <p>Families Supported</p>
              </div>
            </div>
            <div className="impact-card glass small">
              <Globe className="text-secondary" />
              <div>
                <h4>12</h4>
                <p>Countries Reached</p>
              </div>
            </div>
          </div>
          
          <Link href="/charities" className="btn-secondary">
            Explore All Charities
          </Link>
        </div>
        
        <div className="showcase-image-wrapper">
          <div className="image-backglass"></div>
          <div className="image-container">
            <Image 
              src="/impact-charity.jpg" 
              alt="Charity Impact" 
              width={600} 
              height={400} 
              className="impact-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
