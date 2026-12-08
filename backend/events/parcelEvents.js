const EventEmitter = require('events');

class ParcelEvents extends EventEmitter {}
const parcelEvents = new ParcelEvents();
parcelEvents.on('error', (err) => console.error('[EVENT ERROR]', err.message)); // never crash the server

module.exports = parcelEvents; // single shared instance
