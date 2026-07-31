import { useState, useEffect } from 'react';
import { analyticsService } from '../services/analyticsService';

export function useAnalytics() {
  const [overview, setOverview] = useState(null);
  const [priorityData, setPriorityData] = useState(null);
  const [statusData, setStatusData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchOverview = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await analyticsService.getOverview();
      setOverview(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  const fetchPriorityData = async () => {
    try {
      const data = await analyticsService.getTicketsByPriority();
      setPriorityData(data);
    } catch (err) {
      console.error('Failed to fetch priority data:', err);
    }
  };

  const fetchStatusData = async () => {
    try {
      const data = await analyticsService.getTicketsByStatus();
      setStatusData(data);
    } catch (err) {
      console.error('Failed to fetch status data:', err);
    }
  };

  useEffect(() => {
    fetchOverview();
    fetchPriorityData();
    fetchStatusData();
  }, []);

  return { overview, priorityData, statusData, loading, error, refetch: fetchOverview };
}