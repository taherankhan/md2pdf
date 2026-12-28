import { FC, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { AnalyticsService } from '../../services/AnalyticsService';

/** Sends GA4 page_view on every client-side route change and logs AI engine referrals. */
const PageTracker: FC = () => {
  const location = useLocation();
  const checkedAiRef = useRef(false);

  useEffect(() => {
    const path = location.pathname + location.search + location.hash;
    AnalyticsService.trackPageView(path);

    if (!checkedAiRef.current) {
      checkedAiRef.current = true;
      AnalyticsService.trackAiReferralIfPresent(location.pathname, location.search);
    }
  }, [location]);

  return null;
};

export default PageTracker;
