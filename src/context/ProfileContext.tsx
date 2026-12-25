import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { BrandName } from '../data/products';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/storage';

export interface ProfileData {
  name: string;
  email: string;
  initialsColor: string;
  preferredSize: number;
  emailAlertsEnabled: boolean;
  pushAlertsEnabled: boolean;
}

const DEFAULT_PROFILE: ProfileData = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  initialsColor: '#D6FF35',
  preferredSize: 9.5,
  emailAlertsEnabled: true,
  pushAlertsEnabled: false,
};

interface ProfileContextValue {
  profile: ProfileData;
  alertBrands: BrandName[];
  updateProfile: (patch: Partial<ProfileData>) => void;
  toggleAlertBrand: (brand: BrandName) => boolean;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>(() =>
    readStorage<ProfileData>(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE)
  );
  const [alertBrands, setAlertBrands] = useState<BrandName[]>(() =>
    readStorage<BrandName[]>(STORAGE_KEYS.DROP_ALERTS, ['Nike', 'Jordan'])
  );

  useEffect(() => {
    writeStorage(STORAGE_KEYS.PROFILE, profile);
  }, [profile]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.DROP_ALERTS, alertBrands);
  }, [alertBrands]);

  const updateProfile = useCallback((patch: Partial<ProfileData>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleAlertBrand = useCallback((brand: BrandName) => {
    let added = false;
    setAlertBrands((prev) => {
      if (prev.includes(brand)) {
        added = false;
        return prev.filter((b) => b !== brand);
      }
      added = true;
      return [...prev, brand];
    });
    return added;
  }, []);

  const value = useMemo(
    () => ({ profile, alertBrands, updateProfile, toggleAlertBrand }),
    [profile, alertBrands, updateProfile, toggleAlertBrand]
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
}
