//      '''ANURAG SINGH MASKED API '''
//          '''@DEVELOPER_NOVAG '''  


const UPSTREAM_URL = "https://api.unknownbatter.online/api/a2pv2";
const UPSTREAM_KEY = "sk_live_a34e2009eb374271981928e8eeeb41cd0a00cdbd95cbfca392bbf7acb58eac49";
const MY_API_KEY = "Anuragsingh";
const ERROR_MSG = "wrong key or invalid please contact @Developer_NovaG";
const CREDIT_TAG = "@Developer_NovaG";

function extractAadhaarPan(obj) {
  if (Array.isArray(obj)) {
    for (const item of obj) {
      const res = extractAadhaarPan(item);
      if (res) return res;
    }
  } else if (obj !== null && typeof obj === "object") {
    if (
      Object.prototype.hasOwnProperty.call(obj, "aadhaar_no") ||
      Object.prototype.hasOwnProperty.call(obj, "pan_no")
    ) {
      return {
        aadhaar_no: obj.aadhaar_no || null,
        pan_no: obj.pan_no || null
      };
    }
    for (const val of Object.values(obj)) {
      const res = extractAadhaarPan(val);
      if (res) return res;
    }
  }
  return null;
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");

  const sendError = (statusCode = 400) => {
    return res.status(statusCode).json({
      status: false,
      error: ERROR_MSG,
      credit: CREDIT_TAG
    });
  };

  try {
    const query = req.query || {};
    const userKey = String(query.key || "").trim();
    const adhNumber = String(query.adh || "").trim();

    if (userKey !== MY_API_KEY) {
      return sendError(401);
    }

    if (!/^\d{12}$/.test(adhNumber)) {
      return sendError(400);
    }

    const targetUrl = `${UPSTREAM_URL}?adh=${encodeURIComponent(adhNumber)}&key=${encodeURIComponent(UPSTREAM_KEY)}`;
    const upstreamRes = await fetch(targetUrl);

    if (!upstreamRes.ok) {
      return sendError(502);
    }

    const data = await upstreamRes.json();
    const result = extractAadhaarPan(data);

    if (!result || (!result.aadhaar_no && !result.pan_no)) {
      return sendError(404);
    }

    return res.status(200).json({
      aadhaar_no: result.aadhaar_no,
      pan_no: result.pan_no,
      credit: CREDIT_TAG
    });
  } catch (error) {
    return sendError(500);
  }
};
