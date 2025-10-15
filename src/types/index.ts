export interface Stats {
  foodSaved: number;
  peopleFed: number;
  activeDonors: number;
  carbonReduced: number;
}

export interface DonationLocation {
  lat: number;
  lng: number;
  address: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'donor' | 'recipient' | 'volunteer';
  avatar?: string;
}

export interface Donation {
  id: string;
  donor: User;
  foodType: string;
  quantity: number;
  location: DonationLocation;
  expiryTime: Date;
  status: 'available' | 'claimed' | 'completed';
}