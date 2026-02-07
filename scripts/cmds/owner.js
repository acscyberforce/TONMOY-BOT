const axios = require('axios');
const fs = require('fs');
const path = require('path');

module.exports = {
config: {
  name: "info",
  aurthor:"siyam ",
   role: 0,
  shortDescription: " ",
  longDescription: "",
  category: "admin",
  guide: "{pn}"
},

  onStart: async function ({ api, event }) {
  try {
    const ownerInfo = {
      name: '𓆩⟡ 😇⟡𓆪𓆩𝐃𝐗 𝐒𝐔𝐌𝐈➠⚠️',
      gender: '𝐅𝐄𝐌𝐀𝐋𝐄👾🌪️',
      
      
      
      nick: '𝐒𝐔𝐌𝐈 ⚠️‍☠'
    };

    const bold = 'https://files.catbox.moe/0yusuu.mp4'; // Replace with your Google Drive videoid link https://drive.google.com/uc?export=download&id=here put your video id

    const tmpFolderPath = path.join(__dirname, 'tmp');

    if (!fs.existsSync(tmpFolderPath)) {
      fs.mkdirSync(tmpFolderPath);
    }

    const videoResponse = await axios.get(bold, { responseType: 'arraybuffer' });
    const videoPath = path.join(tmpFolderPath, 'owner_video.mp4');

    fs.writeFileSync(videoPath, Buffer.from(videoResponse.data, 'binary'));

    const response = ` 
╭────────────◊
├─⦿ 𝐁𝐨𝐭 & 𝐎𝐰𝐧𝐞𝐫 𝐈𝐧𝐟𝐨𝐫𝐦𝐚𝐭𝐢𝐨𝐧 
├─⦿ 𝐍𝐚𝐦𝐞: ${ownerInfo.name}
├─⦿ 𝗩𝗶͜͡𝗿𝘂𝘀 𝗔𝗹𝗲𝗿𝘁⚡📨
├─⦿ 𝗢𝗽𝗽͜͡𝘀𝘀𝘀 ....... 🎭
├─⦿ 𝗙𝗮𝘃𝗼𝗿𝗶𝘁𝗲 : 𝐓𝐎𝐍𝐌𝐎𝐘 👑📨🌪️
├─⦿ 𝗛𝗼𝗯𝗯𝘆 :  ƒαтнєяѕ σƒƒ ησвιη 🎭
├─⦿ ⚡ᗷᗪ ᗩTTᗩᑕK ᑕYᗷEᖇ ᗩᖇᗰY͜͡ 📨🍷
├─⦿ 🌪️𝗳͟𝗮͟͠𝘁𝗵𝗲𝗿  𝗼͟𝗳   ¢ē໐⚡
├─⦿ ⁷¹³𝗟𝗢𝗔𝗗𝗜𝗡𝗚...........................👾
├─⦿ 𝐆𝐞𝐧𝐝𝐞𝐫:  ${ownerInfo.gender}
├─⦿ 𝐍𝐢𝐜𝐤 : ${ownerInfo.nick}  
╰────────────◊ 
`;

    await api.sendMessage({
      body: response,
      attachment: fs.createReadStream(videoPath)
    }, event.threadID, event.messageID);

    if (event.body.toLowerCase().includes('ownerinfo')) {
      api.setMessageReaction('🚀', event.messageID, (err) => {}, true);
    }
  } catch (error) {
    console.error('Error in ownerinfo command:', error);
    return api.sendMessage('An error occurred while processing the command.', event.threadID);
  }
},
};
