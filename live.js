const { TikTokLiveConnection } = require('tiktok-live-connector');

module.exports = async (req, res) => {
  try {
    const live = await new TikTokLiveConnection('.lesaa_', {}).fetchIsLive();
    res.setHeader('Cache-Control', 's-maxage=60');
    res.status(200).json({ live: Boolean(live) });
  } catch (e) {
    console.error(e);
    res.status(502).json({ live: null });
  }
};
