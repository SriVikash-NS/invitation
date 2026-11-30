import React from 'react';
import { Heart } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { OrnamentalDivider } from './OrnamentalDivider';
import './Footer.css';

export default function Footer() {
  const { couple, weddingDate, footer, meta } = weddingConfig;

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__blessing">{footer.closingBlessing}</p>

        <h2 className="footer__names">
          {couple.bride.shortName}{' '}
          <span className="footer__amp">{couple.separator}</span>{' '}
          {couple.groom.shortName}
        </h2>

        <p className="footer__date">{weddingDate.displayDate}</p>

        <OrnamentalDivider light />

        <p className="footer__hashtag">{meta.hashtag}</p>

        <p className="footer__love">
          <span>Made with</span>
          <Heart size={14} className="footer__heart" fill="currentColor" />
          <span>{footer.madeWithLove.replace(/^Made with love\s*/i, '') || 'for our loved ones'}</span>
        </p>
      </div>
    </footer>
  );
}
