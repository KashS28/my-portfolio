import React from 'react';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';

/**
 * Recruiter Call-to-Action Component
 * Optimized to catch recruiter attention and encourage contact
 */
export default function RecruiterCTA() {
  return (
    <section style={{
      background: `linear-gradient(135deg, rgba(163, 113, 247, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)`,
      border: `2px solid rgba(163, 113, 247, 0.3)`,
      borderRadius: '1.5rem',
      padding: SPACING['2xl'],
      margin: `${SPACING['2xl']} ${SPACING['2xl']}`,
      textAlign: 'center',
      maxWidth: '900px',
      marginLeft: 'auto',
      marginRight: 'auto',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 8px 32px rgba(163, 113, 247, 0.15)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background gradient decoration */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(163, 113, 247, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
        transform: 'translate(100px, -100px)'
      }} />

      <h2 style={{
        color: COLORS.accentPrimary,
        marginTop: 0,
        fontSize: 'clamp(1.5rem, 4vw, 2.2rem)',
        fontWeight: '800',
        letterSpacing: '-0.5px',
        position: 'relative',
        zIndex: 1
      }}>
        🚀 Ready to Build Something Amazing?
      </h2>

      <p style={{
        fontSize: TYPOGRAPHY.sizes.lg,
        color: COLORS.textSecondary,
        marginBottom: SPACING.lg,
        lineHeight: 1.8,
        position: 'relative',
        zIndex: 1,
        maxWidth: '650px',
        marginLeft: 'auto',
        marginRight: 'auto'
      }}>
        I'm actively building ML/AI solutions and leading technical teams. With hands-on expertise in production ML systems, NLP, computer vision, and full-stack development, I'm ready to deliver high-impact results for your organization.
      </p>

      <div style={{
        display: 'flex',
        gap: SPACING.md,
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginBottom: SPACING.lg,
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          background: 'rgba(163, 113, 247, 0.1)',
          padding: `${SPACING.sm} ${SPACING.md}`,
          borderRadius: '0.5rem',
          fontSize: TYPOGRAPHY.sizes.sm,
          color: COLORS.accentPrimary,
          fontWeight: '600'
        }}>
          ✅ Available Now
        </div>
        <div style={{
          background: 'rgba(6, 182, 212, 0.1)',
          padding: `${SPACING.sm} ${SPACING.md}`,
          borderRadius: '0.5rem',
          fontSize: TYPOGRAPHY.sizes.sm,
          color: '#06b6d4',
          fontWeight: '600'
        }}>
          🌍 Remote & On-site
        </div>
        <div style={{
          background: 'rgba(15, 185, 129, 0.1)',
          padding: `${SPACING.sm} ${SPACING.md}`,
          borderRadius: '0.5rem',
          fontSize: TYPOGRAPHY.sizes.sm,
          color: '#10b981',
          fontWeight: '600'
        }}>
          💼 Full-time & Contract
        </div>
      </div>

      <div style={{
        display: 'flex',
        gap: SPACING.md,
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginBottom: SPACING.lg,
        position: 'relative',
        zIndex: 1
      }}>
        <a
          href="https://calendly.com/kashayn-2001/15min"
          target="_blank"
          rel="noreferrer"
          style={{
            padding: `${SPACING.md} ${SPACING.xl}`,
            background: 'linear-gradient(135deg, #a371f7, #ec4899)',
            color: 'white',
            borderRadius: '0.75rem',
            textDecoration: 'none',
            fontWeight: 700,
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            border: 'none',
            fontSize: TYPOGRAPHY.sizes.base,
            boxShadow: '0 4px 15px rgba(163, 113, 247, 0.3)',
            letterSpacing: '0.3px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(163, 113, 247, 0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(163, 113, 247, 0.3)';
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
            background: 'transparent',
            color: COLORS.accentPrimary,
            borderRadius: '0.75rem',
            textDecoration: 'none',
            fontWeight: 700,
            transition: 'all 0.3s ease',
            cursor: 'pointer',
            border: `2px solid ${COLORS.accentPrimary}`,
            fontSize: TYPOGRAPHY.sizes.base,
            letterSpacing: '0.3px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(163, 113, 247, 0.2), rgba(236, 72, 153, 0.2))';
            e.currentTarget.style.borderColor = '#ec4899';
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 10px 30px rgba(163, 113, 247, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.borderColor = COLORS.accentPrimary;
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          👨‍💻 View GitHub
        </a>
      </div>

      <p style={{
        fontSize: TYPOGRAPHY.sizes.sm,
        color: COLORS.textMuted,
        marginTop: SPACING.lg,
        position: 'relative',
        zIndex: 1
      }}>
        Let's connect and explore how I can contribute to your team's success.
      </p>
    </section>
  );
}
