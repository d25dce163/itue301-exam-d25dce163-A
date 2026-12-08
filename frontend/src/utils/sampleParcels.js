// Task 1 only: sample data so the UI works before the API exists (replaced by real API calls in Task 2).
export const SAMPLE_PARCELS = [
  { _id: '1', trackingId: 'SP1733650000001', destinationCity: 'Mumbai', weightKg: 2, serviceType: 'express', status: 'booked', charge: 135, originHubId: { name: 'Vadodara Central', city: 'Vadodara' } },
  { _id: '2', trackingId: 'SP1733650000002', destinationCity: 'Pune', weightKg: 5, serviceType: 'standard', status: 'in-transit', charge: 150, originHubId: { name: 'Ahmedabad Hub', city: 'Ahmedabad' } },
  { _id: '3', trackingId: 'SP1733650000003', destinationCity: 'Delhi', weightKg: 1.5, serviceType: 'express', status: 'out-for-delivery', charge: 120, originHubId: { name: 'Surat Gateway', city: 'Surat' } },
  { _id: '4', trackingId: 'SP1733650000004', destinationCity: 'Jaipur', weightKg: 3, serviceType: 'standard', status: 'delivered', charge: 110, originHubId: { name: 'Vadodara Central', city: 'Vadodara' } },
  { _id: '5', trackingId: 'SP1733650000005', destinationCity: 'Indore', weightKg: 8, serviceType: 'standard', status: 'cancelled', charge: 210, originHubId: { name: 'Ahmedabad Hub', city: 'Ahmedabad' } },
];
export const SAMPLE_HUBS = ['Vadodara Central', 'Ahmedabad Hub', 'Surat Gateway'];
