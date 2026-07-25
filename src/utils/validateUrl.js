const { z } = require("zod");

const urlSchema = z.object({
    url: z.string().url("Invalid URL")
});

module.exports = (url) => {
    return urlSchema.parse({ url });
};