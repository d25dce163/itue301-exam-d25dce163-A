// Delivery stages in order. Used by the timeline, route bar and agent panel.
export const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];
export const STATUS_LABEL = {
  booked: 'Booked', 'in-transit': 'In transit', 'out-for-delivery': 'Out for delivery',
  delivered: 'Delivered', cancelled: 'Cancelled',
};
export const progressOf = (status) => ({ booked: 8, 'in-transit': 40, 'out-for-delivery': 75, delivered: 100, cancelled: 0 }[status] ?? 0);
