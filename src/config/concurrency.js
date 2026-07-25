const pLimit = require("p-limit");

const limit = pLimit(parseInt(process.env.MAX_CONCURRENT) || 20);

module.exports = limit;