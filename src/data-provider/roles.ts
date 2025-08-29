import { useQuery } from '@tanstack/react-query';
import {
  QueryKeys,
  dataService,
} from 'atlasx-data-provider';
import type {
  UseQueryOptions,
  QueryObserverResult,
} from '@tanstack/react-query';
import type * as t from 'atlasx-data-provider';

export const useGetRole = (
  roleName: string,
  config?: UseQueryOptions<t.TRole>,
): QueryObserverResult<t.TRole> => {
  return useQuery<t.TRole>([QueryKeys.roles, roleName], () => dataService.getRole(roleName), {
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    retry: false,
    ...config,
  });
};