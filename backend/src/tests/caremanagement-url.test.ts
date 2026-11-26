import { caremanagementLifecareUrl, caremanagementMunicipalityUrl, caremanagementUrl } from '@utils/caremanagement-url';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@config', async importOriginal => ({
  ...(await importOriginal<Record<string, unknown>>()),
  API_BASE_URL: 'https://api-test.sundsvall.se/',
  MUNICIPALITY_ID: '2281',
  CAREMANAGEMENT_NAMESPACE: 'FINANCIAL_ASSISTANCE',
}));

describe('caremanagementUrl', () => {
  it('builds the URL on the WSO2 gateway, version 1.0, scoped to municipality and namespace', () => {
    expect(caremanagementUrl('errands', 'abc')).toBe('https://api-test.sundsvall.se/caremanagement/1.0/2281/FINANCIAL_ASSISTANCE/errands/abc');
  });

  it('scopes a municipality-only route without the namespace', () => {
    expect(caremanagementMunicipalityUrl('users', 'me', 'settings')).toBe('https://api-test.sundsvall.se/caremanagement/1.0/2281/users/me/settings');
  });

  it("routes an errand's Lifecare calls through caremanagement on the gateway", () => {
    expect(caremanagementLifecareUrl('abc', 'decision')).toBe(
      'https://api-test.sundsvall.se/caremanagement/1.0/2281/FINANCIAL_ASSISTANCE/errands/financial-assistance/abc/lifecare/decision',
    );
  });
});
