const mergeProfile = (profile, updates) => ({
  ...profile,
  ...updates,
  address: {
    ...profile.address,
    ...updates.address
  }
});
