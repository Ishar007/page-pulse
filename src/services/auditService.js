const limit = require("../config/concurrency");
const cache = require("../cache/cache");
const axios = require("axios");
const cheerio = require("cheerio");
const validateUrl = require("../utils/validateUrl");
const logger = require("../logger/logger");


exports.audit = async (url, requestId) => {
    // Validate URL
    validateUrl(url);

    const cached = cache.get(url);

if (cached) {

    logger.info({
        requestId,
        url,
        cached: true
    });

    return {
        ...cached,
        cached: true
    };

}

    const startTime = Date.now();

    const response = await limit(() =>
    axios.get(url, {
        timeout: parseInt(process.env.REQUEST_TIMEOUT),
        maxRedirects: 5,
        headers: {
            "User-Agent": "PagePulseBot/1.0"
        }
    })
);

    const responseTime = Date.now() - startTime;

    const $ = cheerio.load(response.data);

    const title = $("title").text() || "No Title";

    const result = {
        success: true,
        url,
        status: response.status,
        title,
        responseTime,
        cached: false,
        headers: response.headers,
        contentLength: response.headers["content-length"] || "Unknown"
    };
    logger.info({
    requestId,
    url,
    status: response.status,
    responseTime,
    cached: false
});
    cache.set(url, result);

    // Return the result
    return result;
};