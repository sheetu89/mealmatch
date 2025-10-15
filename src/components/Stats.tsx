import { Leaf, Users, Building, Scale } from 'lucide-react';
import type { Stats as StatsType } from '../types';

interface StatsProps {
  stats: StatsType;
}

export function Stats({ stats }: StatsProps) {
  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-green-50 rounded-lg p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Scale className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-semibold text-gray-900">
                  {stats.foodSaved.toLocaleString()}kg
                </p>
                <p className="text-sm text-gray-500">Food Saved</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-semibold text-gray-900">
                  {stats.peopleFed.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">People Fed</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Building className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-semibold text-gray-900">
                  {stats.activeDonors.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">Active Donors</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Leaf className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-2xl font-semibold text-gray-900">
                  {stats.carbonReduced.toLocaleString()}t
                </p>
                <p className="text-sm text-gray-500">CO₂ Reduced</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}