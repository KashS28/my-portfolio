import React from 'react';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';

/**
 * Recruiter Call-to-Action Component
 * Optimized to catch recruiter attention and encourage contact
 */
export default function RecruiterCTA() {
  return (
    <section style={{
      background: `linear-gradient(135deg, rgba(88, 166, 255, 0.1) 0%, rgba(248, 81, 73, 0.1) 100%)`,
      border: `2px solid ${COLORS.accentPrimary}`,
      borderRadius: '1rem',
      padding: SPACING['2xl'],
      margin: `${SPACING['2xl']} 0`,
      textAlign: 'center',
      maxWidth: '800px',
      marginLeft: 'auto',
      marginRight: 'auto'
    }}>
      <h2 style={{
        color: COLORS.accentPrimary,
        marginTop: 0,
        fontSize: 'clamp(1.5rem, 4vw, 2rem)'
      }}>
        Looking for a Machine Learning Engineer?
      </h2>

      <p style={{
        fontSize: TYPOGRAPHY.sizes.lg,
        color: COLORS.textSecondary,
        marginBottom: SPACING.lg,
        lineHeight: 1.8
      }}>
        I'm actively open to opportunities in ML/AI, full-stack development, and innovative tech projects.
        With experience in production ML systems, NLP, computer vision, and web development,
        I'm ready to make an impact on your team.
      </p>

      <div style={{
        display: 'flex',
        gap: SPACING.md,
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginBottom: SPACING.lg
      }}>
        <a
          href="https://calendly.com/kashayn-2001/15min"
          target="_blank"
          rel="noreferrer"
          style={{
            padding: `${SPACING.md} ${SPACING.xl}`,
            background: COLORS.accentPrimary,
            color: 'white',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: 600,
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            border: 'none',
            fontSize: TYPOGRAPHY.sizes.base
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px)';
            e.currentTarget.style.boxShadow = `0 10px 20px rgba(88, 166, 255, 0.3)`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          📅 Schedule a Call
        </a>

        <a
          href="https://github.com/KashS28"
          target="_blank"
          rel="noreferrer"
          style={{
            padding: `${SPACING.md} ${SPACING.xl}`,
            background: COLORS.surfaceBg,
            color: COLORS.accentPrimary,
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: 600,
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            border: `2px solid ${COLORS.accentPrimary}`,
            fontSize: TYPOGRAPHY.sizes.base
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = COLORS.accentPrimary;
            e.currentTarget.style.color = 'white';
            e.currentTarget.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = COLORS.surfaceBg;
            e.currentTarget.style.color = COLORS.accentPrimary;
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          👨‍💻 View Portfolio on GitHub
        </a>
      </div>

      <div style={{
        display: 'flex',
        gap: SPACING.lg,
        justifyContent: 'center',
        flexWrap: 'wrap',
        fontSize: TYPOGRAPHY.sizes.sm,
        color: COLORS.textMuted
      }}>
        <span>📍 Open to Remote & On-site</span>
        <span>•</span>
        <span>💼 Full-time & Contract</span>
        <span>•</span>
        <span>⚡ Available Now</span>
      </div>
    </section>
  );
}
