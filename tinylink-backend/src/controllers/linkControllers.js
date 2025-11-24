const Link = require("../models/Link");
const validUrl = require("valid-url");
const shortid = require("shortid");

function normalizeUrl(url) {
  if (!/^https?:\/\//i.test(url)) return "http://" + url;
  return url;
}

const linkController = {
  createShort: async (req, res) => {
    try {
      const { url, code } = req.body;

      if (!url)
        return res.status(400).json({ message: "URL is required" });

      const normalized = normalizeUrl(url);

      if (!validUrl.isUri(normalized)) {
        return res.status(400).json({ message: "Invalid URL" });
      }

      let finalicode = code && String(code).trim();

      if (finalicode) {
        const exists = await Link.findOne({ code: finalicode });
        if (exists)
          return res.status(409).json({ message: "Code already in use" });
      } else {
        finalicode = shortid.generate();
      }

      const newLink = new Link({
        code: finalicode,
        url: normalized,      // FIXED
        custom: !!code
      });

      await newLink.save();

      res.status(200).json({
        message: "Link saved successfully",
        code: finalicode,
        url: normalized
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },

getLinkandRedirect: async (req, res) => {
  try {
    const { code } = req.params;
    console.log("REDIRECT ROUTE HIT");  // CHECKING

    const link = await Link.findOne({ code });
    console.log("FOUND LINK:", link);   // CHECKING

    if (!link) {
      return res.status(404).json({ message: "Not Found" });
    }

    link.clicks += 1;

    await link.save();
    console.log("CLICK SAVED");  // CHECKING

    return res.redirect(link.url);

  } catch (err) {
    console.error("ERROR in redirect:", err);
    return res.status(500).json({ message: "Server Error" });
  }
},


  listLinks: async (req, res) => {
    try {
      const links = await Link.find().sort({ createdAt: -1 }).limit(500);
      console.log("links",links);
      res.status(200).json(links);
    } catch (err) {
      console.error("Something wrong", err);
      res.status(500).json({ message: "Server Error" });
    }
  },

  getStats: async (req, res) => {
    try {
      const { code } = req.params;
      const link = await Link.findOne({ code });
      if (!link)
        return res.status(404).json({ message: "Not Found" });

      res.json({
        code: link.code,
        url: link.url,
        clicks: link.clicks,
      });
    } catch (err) {
      console.error("Something wrong", err);
      res.status(500).json({ message: "Server Error" });
    }
  },

  deleteLink: async (req, res) => {
  try {
    const { code } = req.params;
    const link = await Link.findOneAndDelete({ code });

    if (!link) {
      return res.status(404).json({ message: "Link not found" });
    }
    return res.status(200).json({ message: "Link deleted successfully" });
  } catch (err) {
    console.error("Delete Error:", err);
    return res.status(500).json({ message: "Server Error" });
  }
}

};

module.exports = linkController;
