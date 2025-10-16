import useSWR from 'swr';
import { api } from '@/lib/api';

export function useLocations(stateId?: number) {
  const { data: states, error: statesError, isLoading: statesLoading } = useSWR(
    'locations/states',
    api.getStates,
    {
      revalidateOnFocus: false,
      dedupingInterval: 300000, // 5 minutes
    }
  );

  const citiesKey = stateId && !isNaN(stateId) ? ['locations/cities', stateId] : null;
  const { data: cities, error: citiesError, isLoading: citiesLoading } = useSWR(
    citiesKey,
    () => citiesKey ? api.getCities(stateId) : Promise.resolve([]),
    {
      revalidateOnFocus: false,
      dedupingInterval: 300000, // 5 minutes
    }
  );

  return {
    states: Array.isArray(states) ? states : [],
    cities: Array.isArray(cities) ? cities : [],
    isLoading: statesLoading || citiesLoading,
    error: statesError || citiesError,
  };
}