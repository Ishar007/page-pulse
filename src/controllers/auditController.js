const auditService = require("../services/auditService");

exports.auditUrl = async (req, res, next) => {

    try {

        const result = await auditService.audit(
            req.body.url,
            req.requestId
        );

        res.status(200).json({

            requestId: req.requestId,

            ...result

        });

    } catch (err) {

        next(err);

    }

};