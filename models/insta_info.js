const mongoose = require('mongoose');

const insta_info = new mongoose.Schema({
username: String,
  password: String
});

module.exports = mongoose.model('instaInfo', insta_info);
