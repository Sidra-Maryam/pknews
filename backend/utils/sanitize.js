const sanitizeHtml = require("sanitize-html");

const options = {
  allowedTags: ["p", "br", "h2", "h3", "blockquote", "ul", "ol", "li", "strong", "em", "u", "s", "code", "pre", "hr", "img"],
  allowedAttributes: {
    "*": ["style"],
    img: ["src", "alt"],
  },
  allowedStyles: {
    "*": { "text-align": [/^(left|right|center|justify)$/] },
  },
  allowedSchemes: ["https"],
  allowedSchemesByTag: { img: ["https"] },
  // only allow images that come from your Cloudinary
  exclusiveFilter: (frame) =>
    frame.tag === "img" && !/^https:\/\/res\.cloudinary\.com\//.test(frame.attribs.src || ""),
};

const cleanContent = (html) => sanitizeHtml(html || "", options);

const cleanImageUrl = (url) =>
  /^https:\/\/res\.cloudinary\.com\//.test(url || "") ? url : null;

module.exports = { cleanContent, cleanImageUrl };