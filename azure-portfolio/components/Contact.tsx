"use client";

import { useState } from "react";
import {
  Send,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Copy,
  Check,
} from "lucide-react";
import { profileData } from "@/lib/data";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-box reveal">
          <div className="contact-intro">
            <h2>
              Mari berbicara tentang{" "}
              <span className="accent-text">pekerjaan teknis.</span>
            </h2>

            <p className="contact-lead">
              Untuk kesempatan kerja, magang, atau diskusi proyek, hubungi saya
              melalui kanal berikut.
            </p>

            <p className="contact-location">
              <MapPin size={15} strokeWidth={2} aria-hidden="true" />
              <span>{profileData.address}</span>
            </p>
          </div>

          <div className="contact-channels">
            <a
              href={`mailto:${profileData.email}`}
              className="btn btn-primary contact-primary-btn"
            >
              <Send size={16} strokeWidth={2} aria-hidden="true" />
              <span>Kirim Email</span>
            </a>

            <div className="channel-list">
              <div className="channel-row">
                <a
                  href={`mailto:${profileData.email}`}
                  className="channel-link"
                >
                  <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span>{profileData.email}</span>
                </a>
                <button
                  type="button"
                  className="channel-copy"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                >
                  {copied ? (
                    <>
                      <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                      <span>Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} strokeWidth={2} aria-hidden="true" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              <a href={profileData.phoneHref} className="channel-row channel-link">
                <span className="channel-left">
                  <Phone size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span className="tabular-nums">{profileData.phoneDisplay}</span>
                </span>
                <span className="channel-hint">Telepon</span>
              </a>

              <a
                href={profileData.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-row channel-link"
              >
                <span className="channel-left">
                  <MessageCircle size={16} strokeWidth={1.9} aria-hidden="true" />
                  <span>WhatsApp</span>
                </span>
                <span className="channel-hint">Chat langsung</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
