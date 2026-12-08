const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 60 }); // 60-second TTL
cache.KEY = 'hubs:all';
module.exports = cache;
