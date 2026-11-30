import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HeartHandshake, MessageCircle, Send, Share2 } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCorner, OrnamentalDivider } from './OrnamentalDivider';
import './RsvpSection.css';

function buildRsvpWhatsAppUrl(data) {
  const { couple, rsvp } = weddingConfig;
  const attendanceText =
    data.attending === 'yes'
      ? `Yes, Joyfully Attending (${data.guestCount} ${
          Number(data.guestCount) === 1 ? 'Guest' : 'Guests'
        })`
      : 'No, Unable to Attend';

  const lines = [
    `*Wedding RSVP — ${couple.bride.shortName} & ${couple.groom.shortName}*`,
    `Name: ${data.guestName}`,
    `Attendance: ${attendanceText}`,
  ];

  if (data.message) {
    lines.push(`Message: ${data.message}`);
  }

  return `https://wa.me/${rsvp.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export default function RsvpSection() {
  const { rsvp, whatsapp } = weddingConfig;

  const [formData, setFormData] = useState({
    guestName: '',
    guestCount: '2',
    attending: 'yes',
    message: '',
  });
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.guestName.trim();

    if (!trimmedName) {
      setError('Please enter your name to confirm your RSVP.');
      return;
    }

    const cleanedData = {
      ...formData,
      guestName: trimmedName,
      message: formData.message.trim(),
    };

    const whatsappUrl = buildRsvpWhatsAppUrl(cleanedData);
    cleanedData.whatsappUrl = whatsappUrl;
    setSubmittedData(cleanedData);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleWhatsAppShare = () => {
    const shareUrl = window.location.href;
    const text = `${whatsapp.messageText} ${shareUrl}`;
    const whatsappHref = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="rsvp" className="section rsvp-section silk-texture">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">{rsvp.eyebrow}</span>
          <h2 className="section-title">{rsvp.heading}</h2>
          <OrnamentalDivider />
          <p className="section-subtitle">{rsvp.subtitle}</p>
        </motion.div>

        <motion.div
          className="rsvp-card"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
        >
          <FloralCorner position="top-left" />
          <FloralCorner position="top-right" />
          <FloralCorner position="bottom-left" />
          <FloralCorner position="bottom-right" />

          {submittedData ? (
            <motion.div
              className="rsvp-success"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
            >
              <div className="rsvp-success__icon">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="rsvp-success__title">{rsvp.successTitle}</h3>
              <p className="rsvp-success__guest">
                Dear <strong>{submittedData.guestName}</strong>,{' '}
                {submittedData.attending === 'yes'
                  ? `we have noted ${submittedData.guestCount} ${
                      Number(submittedData.guestCount) === 1 ? 'guest' : 'guests'
                    }.`
                  : 'thank you for letting us know.'}
              </p>
              <p className="rsvp-success__text">
                {submittedData.attending === 'yes'
                  ? rsvp.successMessageAccept
                  : rsvp.successMessageDecline}
              </p>

              {submittedData.message && (
                <blockquote className="rsvp-success__quote">
                  &ldquo;{submittedData.message}&rdquo;
                </blockquote>
              )}

              <div className="rsvp-success__actions">
                <a
                  href={submittedData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <MessageCircle size={17} />
                  <span>Send RSVP on WhatsApp</span>
                </a>
                <button
                  type="button"
                  className="btn-outline-maroon"
                  onClick={() => setSubmittedData(null)}
                >
                  Update Response
                </button>
              </div>
            </motion.div>
          ) : (
            <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
              <div className="rsvp-field">
                <label htmlFor="guestName">Full Name *</label>
                <input
                  id="guestName"
                  name="guestName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.guestName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="rsvp-row">
                <div className="rsvp-field">
                  <label htmlFor="attending">Will You Attend?</label>
                  <div className="rsvp-radio-group" role="radiogroup" aria-label="Attendance confirmation">
                    <label
                      className={`rsvp-radio ${
                        formData.attending === 'yes' ? 'rsvp-radio--active' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="attending"
                        value="yes"
                        checked={formData.attending === 'yes'}
                        onChange={handleChange}
                      />
                      <span>Yes, Joyfully Attending</span>
                    </label>
                    <label
                      className={`rsvp-radio ${
                        formData.attending === 'no' ? 'rsvp-radio--active' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="attending"
                        value="no"
                        checked={formData.attending === 'no'}
                        onChange={handleChange}
                      />
                      <span>No, Unable to Attend</span>
                    </label>
                  </div>
                </div>

                <div className="rsvp-field">
                  <label htmlFor="guestCount">Number of Guests</label>
                  <select
                    id="guestCount"
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleChange}
                    disabled={formData.attending === 'no'}
                  >
                    {Array.from({ length: rsvp.maxGuests }, (_, i) => i + 1).map((num) => (
                      <option key={num} value={String(num)}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rsvp-field">
                <label htmlFor="message">Blessings or Note (Optional)</label>
                <textarea
                  id="message"
                  name="message"
                  rows="3"
                  placeholder="Share your blessings, arrival details, or a warm note for the couple..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              {error && (
                <p className="rsvp-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="btn-gold rsvp-submit">
                <Send size={16} />
                <span>{rsvp.submitLabel}</span>
              </button>
            </form>
          )}
        </motion.div>

        {/* WhatsApp Share Box */}
        <motion.div
          className="whatsapp-box"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <div className="whatsapp-box__info">
            <HeartHandshake size={24} className="whatsapp-box__icon" />
            <div>
              <h3>Share This Invitation</h3>
              <p>Invite loved ones by sharing our digital wedding card on WhatsApp.</p>
            </div>
          </div>

          <button
            type="button"
            className="whatsapp-btn"
            onClick={handleWhatsAppShare}
          >
            <Share2 size={17} />
            <span>{whatsapp.buttonLabel}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
