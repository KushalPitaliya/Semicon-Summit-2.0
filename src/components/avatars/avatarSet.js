/** Which avatar a participant gets: 'male' | 'female' | 'neutral' (Prefer not to say / unknown). */
export const avatarVariantFor = (gender) => (gender === 'female' ? 'female' : gender === 'male' ? 'male' : 'neutral');
