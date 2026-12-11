'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy, ProjectStep } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyExperience.module.scss';

export type CaseStudyJourneyStep = {
  title: string;
  description: string;
};

export type CaseStudyExperienceProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  paragraphs?: ReadonlyArray<string> | string[];
  journeyEyebrow?: string;
  journey?: ReadonlyArray<CaseStudyJourneyStep> | CaseStudyJourneyStep[] | ProjectStep[];
  project?: ProjectCaseStudy;
  className?: string;
};

export function CaseStudyExperience({
  id = 'experience',
  title,
  subtitle,
  paragraphs,
  journeyEyebrow = 'Simplified user journey',
  journey,
  project,
  className = '',
}: CaseStudyExperienceProps) {
  const [activeStep, setActiveStep] = useState(0);

  // Fully dynamic resolution with fallback to project data, then generic fallbacks
  const resolvedTitle = title ?? project?.experience?.title ?? 'An Experience Built Around Content Discovery';
  const resolvedSubtitle = subtitle ?? project?.experience?.subtitle ?? 'Entertainment stays central while browsing remains simple and accessible.';
  const resolvedParagraphs = paragraphs ?? project?.experience?.paragraphs ?? [];

  const resolvedSteps: CaseStudyJourneyStep[] = journey
    ? journey.map((step) => ({
        title: step.title,
        description: step.description,
      }))
    : project?.journey
    ? project.journey.map((step) => ({
        title: step.title,
        description: step.description,
      }))
    : [];

  return (
    <section className={`${styles.experienceSection} ${className}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        <div className={styles.experienceGrid}>
          {/* Left Column: Fixed Sticky Top Container */}
          <div className={styles.leftStickyCol}>
            <PortfolioReveal className={styles.leftColumn}>
              <h2 id={`${id}-heading`} className={styles.sectionHeading}>
                {resolvedTitle}
              </h2>

              {resolvedSubtitle && <p className={styles.sectionSubtitle}>{resolvedSubtitle}</p>}

              {resolvedParagraphs.length > 0 && (
                <div className={styles.paragraphs}>
                  {resolvedParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}
            </PortfolioReveal>
          </div>

          {/* Right Column: User Journey Steps */}
          {resolvedSteps.length > 0 && (
            <div className={styles.rightColumn}>
              {journeyEyebrow && (
                <PortfolioReveal className={styles.journeyHeader}>
                  <span className={styles.journeyLine} aria-hidden="true" />
                  <span className={styles.journeyEyebrow}>{journeyEyebrow}</span>
                </PortfolioReveal>
              )}

              <div className={styles.journeyList}>
                {resolvedSteps.map((step, idx) => {
                  const isActive = activeStep === idx;
                  const formattedNum = String(idx + 1);
                  return (
                    <PortfolioReveal key={step.title || idx} delay={idx * 0.05} y={14}>
                      <motion.div
                        className={`${styles.journeyItem} ${isActive ? styles.activeItem : ''}`}
                        onClick={() => setActiveStep(idx)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            setActiveStep(idx);
                          }
                        }}
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <span className={styles.stepNum}>{formattedNum}</span>
                        <div className={styles.stepBody}>
                          <h3 className={styles.stepTitle}>{step.title}</h3>
                          <p className={styles.stepDescription}>{step.description}</p>
                        </div>
                      </motion.div>
                    </PortfolioReveal>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
