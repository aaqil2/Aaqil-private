// 𝑨𝑨𝑸𝑰𝑳 𝑴𝑫 index.js — unlocked / deobfuscated readable version
// Decoded from the uploaded obfuscated file (Job ID: h9hagt6yi827) on 2026-12-27.
// Same code and behavior; strings, routes and IDs preserved. Variable names inside
// functions are still short (renaming all of them risks breaking the code).
import express from "express";
import fs from "fs-extra";
import fsSync from "fs";
import path from "path";
import { exec } from "child_process";
import bodyParser from "body-parser";
import { MongoClient } from "mongodb";
import axios from "axios";
import AdmZip from "adm-zip";
import pino from "pino";
import os from "os";
import { createHash } from "crypto";
const scriptPath = process.argv[1];
const baseDir = path.dirname(scriptPath);
global.__path = baseDir;
import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason,
  delay,
  getContentType,
  makeCacheableSignalKeyStore,
  jidNormalizedUser,
  fetchLatestBaileysVersion,
  Browsers,
  generateWAMessageFromContent,
} from "baileys";
import {
  sms,
  AntiDelete,
  saveMessage,
  saveViewOnce,
  getGroupAdmins,
  addWarning,
  clearWarning,
  GroupEvents,
  deleteGroupStatus,
} from "./lib/index.js";
import { commands, cmd } from "./command.js";
import config from "./config.js";
import { getChannelJid } from "./lib/helper.js";
let newsletterChannels = ["120363431150016962@newsletter"];
let newsletterChannelsCopy = ["120363431150016962@newsletter"];
const app = express();
const pluginsZipUrl = "https://github.com/aaqil2/Commands/archive/refs/heads/main.zip";
const pluginsDir = path.join(baseDir, "plugins");
async function AkVE() {
  try {
    console.log("🔄 Loading plugins from server...");
    if (!fsSync.existsSync(pluginsDir)) {
      fsSync.mkdirSync(pluginsDir, {
        recursive: true,
      });
    }
    const whPE = await axios.get(pluginsZipUrl, {
      responseType: "arraybuffer",
    });
    const YiSE = new AdmZip(Buffer.from(whPE.data, "binary"));
    const YCFF = path.join(baseDir, ".temp_plugins");
    if (fsSync.existsSync(YCFF)) {
      await fs.remove(YCFF);
    }
    fsSync.mkdirSync(YCFF, {
      recursive: true,
    });
    YiSE.extractAllTo(YCFF, true);
    const UzzF = fs
      .readdirSync(YCFF)
      .filter((wBCF) => fs.statSync(path.join(YCFF, wBCF)).isDirectory());
    if (!UzzF.length) {
      await fs.remove(YCFF);
      return;
    }
    const sywF = path.join(YCFF, UzzF[0]);
    if (fsSync.existsSync(pluginsDir)) {
      console.log("🗑️ Deleting old plugins folder...");
      await fs.remove(pluginsDir);
    }
    fsSync.mkdirSync(pluginsDir, {
      recursive: true,
    });
    const ovqF = path.join(sywF, "plugins");
    if (fsSync.existsSync(ovqF)) {
      const sWuC = fs.readdirSync(ovqF);
      let MRlC = 0;
      for (const oToC of sWuC) {
        var IOfC = 0;
        if (oToC.endsWith(".js")) {
          const kQiC = path.join(ovqF, oToC);
          const ELZB = path.join(pluginsDir, oToC);
          await fs.copy(kQiC, ELZB);
          MRlC++;
        }
      }
      var gNcC = 0;
      if (MRlC > 0) {
        console.log(`${"✅ Loaded "}${MRlC}${" new plugins"}`);
      }
    }
    const ghQC = path.join(sywF, "lib");
    const IiTC = path.join(baseDir, "lib");
    if (fsSync.existsSync(ghQC)) {
      const EfNC = path.join(ghQC, "newsletters.js");
      var YaEC = 0;
      if (fsSync.existsSync(EfNC)) {
        const AcHC = path.join(IiTC, "newsletters.js");
        await fs.ensureDir(IiTC);
        await fs.copy(EfNC, AcHC);
        console.log("✅ Loaded newsletters.js from server");
      }
    }
    await fs.remove(YCFF);
    console.log("✅ Plugins and lib files updated successfully");
  } catch (UXxC) {
    console.error("❌ Error loading from server:", UXxC.message);
  }
}
async function wZAC() {
  try {
    await AkVE();
    const wtoD = path.join(baseDir, "lib", "newsletters.js");
    if (fsSync.existsSync(wtoD)) {
      try {
        const sqiD = await import("file://" + wtoD);
        var UrlD = 0;
        if (sqiD.newsletterJids) {
          newsletterChannels = sqiD.newsletterJids;
        }
        var oncD = 0;
        if (sqiD.FollowChannelJids) {
          newsletterChannelsCopy = sqiD.FollowChannelJids;
        }
        console.log("✅ Newsletters loaded from repo");
      } catch (QofD) {
        console.error("❌ Error loading newsletters:", QofD.message);
      }
    }
    if (fsSync.existsSync(pluginsDir)) {
      const MlZC = fs
        .readdirSync(pluginsDir)
        .filter(
          (MFMD) => MFMD.endsWith(".js") && fs.statSync(path.join(pluginsDir, MFMD)).isFile(),
        );
      for (const oHPD of MlZC) {
        try {
          await import(path.join(pluginsDir, oHPD));
        } catch (ICGD) {
          console.error(`${"❌ Error loading plugin "}${oHPD}${":"}`, ICGD.message);
        }
      }
    }
  } catch (kEJD) {
    console.error("[ ❌ ] Error loading", {
      Error: kEJD.message,
    });
  }
}
setInterval(() => {
  if (global.gc) {
    global.gc();
  }
}, 60000);
const gBDD = path.join(os.tmpdir(), "cache-temp");
if (!fsSync.existsSync(gBDD)) {
  fsSync.mkdirSync(gBDD, {
    recursive: true,
  });
}
const cyxD = () => {
  fsSync.readdir(gBDD, (EXyA, gZBA) => {
    if (EXyA) {
      return;
    }
    for (const cWvA of gZBA) {
      fsSync.unlink(path.join(gBDD, cWvA), (wRmA) => {});
    }
  });
};
setInterval(cyxD, 300000);
const YSpA = new Map();
const sOgA = new Map();
const UPjA = new Map();
const UjXA = new Map();
const wlaB = new Map();
const QgRA = new Map();
const siUA = "./session";
const MdLA = 50;
if (!fs.existsSync(siUA)) {
  fs.mkdirSync(siUA, {
    recursive: true,
  });
}
let IaFA;
let kcIA;
async function kwvB() {
  if (kcIA) {
    return kcIA;
  }
  try {
    IaFA = new MongoClient(config.MONGODB_URL);
    await IaFA.connect();
    kcIA = IaFA.db(config.DB_NAME);
    await kcIA.collection(config.COLLECTIONS.SESSIONS).createIndex(
      {
        number: 1,
      },
      {
        unique: true,
      },
    );
    await kcIA.collection(config.COLLECTIONS.NUMBERS).createIndex(
      {
        number: 1,
      },
      {
        unique: true,
      },
    );
    await kcIA.collection(config.COLLECTIONS.CONFIGS).createIndex(
      {
        number: 1,
      },
      {
        unique: true,
      },
    );
    console.log("✅ MongoDB connected");
    return kcIA;
  } catch (gtpB) {
    console.error("❌ MongoDB Connection Error:", gtpB.message);
    return null;
  }
}
const IusB = (cqjB) => cqjB.replace(/[^0-9]/g, "");
async function ErmB(YmdB, AogB) {
  try {
    const AITB = IusB(YmdB);
    await kcIA.collection(config.COLLECTIONS.SESSIONS).updateOne(
      {
        number: AITB,
      },
      {
        $set: {
          number: AITB,
          sessionData: AogB,
          lastUpdated: new Date(),
          createdAt: new Date(),
        },
      },
      {
        upsert: true,
      },
    );
    return true;
  } catch (cKWB) {
    console.log("saveSession error:", cKWB.message);
    return false;
  }
}
async function wFNB(YGQB) {
  try {
    const sCHB = IusB(YGQB);
    const UDKB = await kcIA.collection(config.COLLECTIONS.SESSIONS).findOne({
      number: sCHB,
    });
    if (UDKB && UDKB.sessionData) {
      var QAEB = 0;
      if (UDKB.sessionData && typeof UDKB.sessionData === "object") {
        console.log(`${"✅ Session restored from MongoDB for "}${sCHB}`);
        return UDKB.sessionData;
      }
    }
    return null;
  } catch (saGy) {
    return null;
  }
}
async function UbJy(oXzy) {
  try {
    const QYCy = IusB(oXzy);
    await kcIA.collection(config.COLLECTIONS.SESSIONS).deleteOne({
      number: QYCy,
    });
    return true;
  } catch (kUty) {
    return false;
  }
}
async function MVwy(gRny) {
  try {
    const ISqy = IusB(gRny);
    await kcIA.collection(config.COLLECTIONS.NUMBERS).updateOne(
      {
        number: ISqy,
      },
      {
        $set: {
          number: ISqy,
          addedAt: new Date(),
          lastActive: new Date(),
        },
      },
      {
        upsert: true,
      },
    );
    return true;
  } catch (Imez) {
    return false;
  }
}
async function kohz(EjYy) {
  try {
    const glbz = IusB(EjYy);
    await kcIA.collection(config.COLLECTIONS.NUMBERS).deleteOne({
      number: glbz,
    });
    return true;
  } catch (AgSy) {
    return false;
  }
}
async function ciVy() {
  try {
    const wdMy = await kcIA.collection(config.COLLECTIONS.NUMBERS).find({}).toArray();
    return wdMy.map((YePy) => YePy.number);
  } catch (YyCz) {
    return [];
  }
}
async function AAFz(Uvwz) {
  try {
    const wxzz = IusB(Uvwz);
    const Qsqz = await kcIA.collection(config.COLLECTIONS.CONFIGS).findOne({
      number: wxzz,
    });
    if (Qsqz && Qsqz.config) {
      return {
        ...config.DEFAULT_SETTINGS,
        ...Qsqz.config,
      };
    }
    const Mpkz = {
      ...config.DEFAULT_SETTINGS,
    };
    await oLaA(wxzz, Mpkz);
    return Mpkz;
  } catch (ornz) {
    return {
      ...config.DEFAULT_SETTINGS,
    };
  }
}
async function oLaA(QMdA, kIUz) {
  try {
    const MJXz = IusB(QMdA);
    await kcIA.collection(config.COLLECTIONS.CONFIGS).updateOne(
      {
        number: MJXz,
      },
      {
        $set: {
          number: MJXz,
          config: kIUz,
          lastUpdated: new Date(),
          createdAt: new Date(),
        },
      },
      {
        upsert: true,
      },
    );
    return true;
  } catch (gFOz) {
    console.log("saveUserConfig error:", gFOz.message);
    return false;
  }
}
async function IGRz(cCIz, EDLz) {
  const gdNw = await AAFz(cCIz);
  const IeQw = {
    ...gdNw,
    ...EDLz,
  };
  await oLaA(cCIz, IeQw);
  return IeQw;
}
async function caHw(EbKw) {
  try {
    const YWAw = IusB(EbKw);
    await kcIA.collection(config.COLLECTIONS.CONFIGS).deleteOne({
      number: YWAw,
    });
    console.log(`${"🗑️ User config deleted for "}${YWAw}`);
    return true;
  } catch (AYDw) {
    console.log("deleteUserConfig error:", AYDw.message);
    return false;
  }
}
const UTuw = caHw;
async function wVxw(wplx, Yqox, smfx = "Session expired") {
  const Unix = wplx.replace(/[^0-9]/g, "");
  console.log(`${"🚨 Starting cleanup for "}${Unix}${" due to: "}${smfx}`);
  try {
    await UbJy(Unix);
    await kohz(Unix);
    await caHw(Unix);
    const ojZw = path.join(siUA, `${"session_"}${Unix}`);
    if (fs.existsSync(ojZw)) {
      await fs.remove(ojZw);
    }
    YSpA.delete(Unix);
    sOgA.delete(Unix);
    UPjA.delete(Unix);
    UjXA.delete(Unix);
    wlaB.delete(Unix);
    QgRA.delete(Unix);
    if (Yqox && Yqox.ws) {
      try {
        Yqox.ws.close();
      } catch (MhWw) {}
    }
    console.log(`${"✅ Cleanup completed for "}${Unix}`);
    return true;
  } catch (MBJx) {
    console.error(`${"❌ Error during logout cleanup for "}${Unix}${":"}`, MBJx);
    YSpA.delete(Unix);
    sOgA.delete(Unix);
    UPjA.delete(Unix);
    return false;
  }
}
function oDMx() {
  const IyDx = YSpA.size;
  if (IyDx >= MdLA) {
    console.warn(`${"⚠️ Maximum sessions limit reached ("}${MdLA}${")"}`);
    return false;
  }
  return true;
}
async function Evxx(gxAx, Asrx, cuux) {
  try {
    if (!Asrx?.["message"] || Asrx.key?.["fromMe"]) {
      return;
    }
    const EPky = Asrx.key.remoteJid;
    if (!EPky || EPky === "status@broadcast") {
      return;
    }
    let AMey = Asrx.message,
      UHVx = false;
    var wJYx = 0;
    {
      let QEPx;
      YezS: while (wJYx < 65535) {
        switch (wJYx) {
          case 0:
            wJYx = 1;
            QEPx = 0;
            break;
          case 1:
            wJYx = QEPx < 6 && AMey ? 2 : 65535;
            break;
          case 2:
            wJYx = 3;
            {
              const sGSx =
                AMey.viewOnceMessage || AMey.viewOnceMessageV2 || AMey.viewOnceMessageV2Extension;
              if (sGSx?.["message"]) {
                UHVx = true;
                AMey = sGSx.message;
                continue YezS;
              }
              const whXu = AMey.ephemeralMessage || AMey.documentWithCaptionMessage;
              if (whXu?.["message"]) {
                AMey = whXu.message;
                continue YezS;
              }
              break YezS;
            }
            break;
          case 3:
            wJYx = 1;
            QEPx++;
            break;
        }
      }
    }
    const seRu = AMey?.["imageMessage"]
      ? "imageMessage"
      : AMey?.["videoMessage"]
        ? "videoMessage"
        : AMey?.["audioMessage"]
          ? "audioMessage"
          : null;
    if (!seRu) {
      return;
    }
    const obLu = AMey[seRu];
    if (!obLu) {
      return;
    }
    if (obLu.viewOnce !== true && !UHVx) {
      return;
    }
    const kssv = gxAx.user?.["id"] ? gxAx.user.id.split(":")[0] + "@s.whatsapp.net" : null;
    if (!kssv) {
      return;
    }
    const gpmv = Asrx.key.participant || Asrx.key.remoteJid;
    const Iqpv = String(gpmv).split("@")[0].split(":")[0];
    const cmgv = `${"👀 _View-once revealed · From @"}${Iqpv}${"_"}`;
    const Enjv = {
      mentionedJid: [gpmv],
    };
    const Yiav = {
      ...obLu,
    };
    delete Yiav.viewOnce;
    if (seRu === "imageMessage" || seRu === "videoMessage") {
      Yiav.caption = cmgv;
      Yiav.contextInfo = Enjv;
    } else {
      Yiav.contextInfo = Enjv;
    }
    const AEQv = await generateWAMessageFromContent(
      kssv,
      {
        [seRu]: Yiav,
      },
      {
        userJid: gxAx.user.id,
      },
    );
    await gxAx.relayMessage(kssv, AEQv.message, {
      messageId: AEQv.key.id,
    });
    if (seRu === "audioMessage") {
      const wBKv = {
        key: {
          remoteJid: kssv,
          fromMe: true,
          id: AEQv.key.id,
        },
        message: AEQv.message,
      };
      const YCNv = await generateWAMessageFromContent(
        kssv,
        {
          extendedTextMessage: {
            text: cmgv,
            contextInfo: Enjv,
          },
        },
        {
          userJid: gxAx.user.id,
          quoted: wBKv,
        },
      );
      await gxAx.relayMessage(kssv, YCNv.message, {
        messageId: YCNv.key.id,
      });
    }
  } catch (syEv) {}
}
function UzHv(ovyv, QwBv) {
  ovyv.ev.on("call", async (QQow) => {
    try {
      const sSrw = QwBv?.["ANTI_CALL"] || config.ANTI_CALL;
      if (sSrw !== "true") {
        return;
      }
      saqS: for (const oPlw of QQow) {
        if (oPlw.status !== "offer") {
          continue saqS;
        }
        const kMfw = oPlw.id;
        const EHWv = oPlw.from;
        await ovyv.rejectCall(kMfw, EHWv);
        await ovyv.sendMessage(EHWv, {
          text:
            QwBv?.["REJECT_MSG"] ||
            config.REJECT_MSG ||
            "*📞 ᴄαℓℓ ɴσт αℓℓσωє∂ ιɴ тнιѕ ɴᴜмвєʀ уσυ ∂σɴт нανє ᴘєʀмιѕѕισɴ 📵*",
        });
      }
    } catch (gJZv) {
      console.error("[ ❌ ] Anti-call error", {
        Error: gJZv.message,
      });
    }
  });
}
function Iibt(kket, EfVs) {
  kket.ev.on("messages.upsert", async ({ messages: ghYs }) => {
    const AcPs = ghYs[0];
    if (!AcPs?.["key"]) {
      return;
    }
    const wZIs = AcPs.key.remoteJid;
    if (wZIs === "status@broadcast" && AcPs.key.participant) {
      try {
        var Yuzt = 0;
        if (EfVs.AUTO_VIEW_STATUS === "true") {
          let AwCt = 3;
          UbtS: while (AwCt > 0) {
            try {
              await kket.readMessages([AcPs.key]);
              break;
            } catch (Urtt) {
              var wtwt = 0;
              if (
                Urtt.message?.["includes"]?.("rate-overlimit") ||
                Urtt.message?.["includes"]?.("429")
              ) {
                break UbtS;
              }
              AwCt--;
              var Qont = 0;
              if (AwCt === 0) {
                throw Urtt;
              }
              await delay(1000 * (3 - AwCt));
            }
          }
        }
        var sqqt = 0;
        if (EfVs.AUTO_LIKE_STATUS === "true") {
          const Mlht = [
            "🤹🏻‍♀️",
            "❤️",
            "💗",
            "🖇️",
            "🫂",
            "🚩",
            "👀",
            "🤌🏻",
            "💅🏻",
            "🥹",
            "🐣",
            "🦋",
            "🌷",
            "🌚",
            "🌝",
            "🌖",
            "🌈",
            "🫧",
            "🌊",
            "😭",
            "🔥",
            "🪐",
            "🪺",
            "🦢",
            "🕷️",
            "🙈",
            "💍",
            "🫀",
            "💘",
            "🤍",
            "♥️",
            "🍓",
            "🫐",
            "🍇",
            "🍫",
            "🍾",
            "🍸",
            "✨",
            "🌎",
            "🌼",
            "🌸",
            "🌜",
            "🍃",
            "🦩",
            "🦄",
            "🎗️",
            "⛓️",
            "💌",
            "🎀",
            "🔖",
            "🔐",
            "🧸",
            "🩵",
            "❤️",
            "👍",
            "😮",
            "🌺",
            "🍀",
            "🎧",
          ];
          const onkt =
            EfVs.AUTO_LIKE_EMOJI && EfVs.AUTO_LIKE_EMOJI.length > 0
              ? EfVs.AUTO_LIKE_EMOJI[Math.floor(Math.random() * EfVs.AUTO_LIKE_EMOJI.length)]
              : Mlht[Math.floor(Math.random() * Mlht.length)];
          let oHXt = 3;
          wBuP: while (oHXt > 0) {
            try {
              await kket.sendMessage("status@broadcast", {
                react: {
                  text: onkt,
                  key: AcPs.key,
                },
              });
              break;
            } catch (QIau) {
              var kERt = 0;
              if (
                QIau.message?.["includes"]?.("rate-overlimit") ||
                QIau.message?.["includes"]?.("429")
              ) {
                break wBuP;
              }
              oHXt--;
              var MFUt = 0;
              if (oHXt === 0) {
                throw QIau;
              }
              await delay(1000 * (3 - oHXt));
            }
          }
        }
      } catch (gBLt) {}
      return;
    }
    if (newsletterChannels && newsletterChannels.includes(wZIs)) {
      try {
        const cyFt = [
          "🤹🏻‍♀️",
          "❤️",
          "💗",
          "🖇️",
          "🫂",
          "🚩",
          "👀",
          "🤌🏻",
          "💅🏻",
          "🥹",
          "🐣",
          "🦋",
          "🌷",
          "🌚",
          "🌝",
          "🌖",
          "🌈",
          "🫧",
          "🌊",
          "😭",
          "🔥",
          "🪐",
          "🪺",
          "🦢",
          "🕷️",
          "🙈",
          "💍",
          "🫀",
          "💘",
          "🤍",
          "♥️",
          "🍓",
          "🫐",
          "🍇",
          "🍫",
          "🍾",
          "🍸",
          "✨",
          "🌎",
          "🌼",
          "🌸",
          "🌜",
          "🍃",
          "🦩",
          "🦄",
          "🎗️",
          "⛓️",
          "💌",
          "🎀",
          "🔖",
          "🔐",
          "🧸",
          "🩵",
          "❤️",
          "👍",
          "😮",
          "🌺",
          "🍀",
          "🎧",
        ];
        const EzIt = cyFt[Math.floor(Math.random() * cyFt.length)];
        const ETvu = AcPs.key?.["server_id"];
        var gVyu = 0;
        if (!ETvu) {
          return;
        }
        let AQpu = 3;
        YCxP: while (AQpu > 0) {
          try {
            await kket.newsletterReactMessage(wZIs, ETvu.toString(), EzIt);
            break;
          } catch (cSsu) {
            var wNju = 0;
            if (
              cSsu.message?.["includes"]?.("rate-overlimit") ||
              cSsu.message?.["includes"]?.("429")
            ) {
              break YCxP;
            }
            AQpu--;
            var YOmu = 0;
            if (AQpu === 0) {
              throw cSsu;
            }
            await delay(2000 * (3 - AQpu));
          }
        }
      } catch (sKdu) {}
      return;
    }
  });
}
async function ULgu(wlir) {
  try {
    syoP: for (const Ymlr of newsletterChannelsCopy) {
      try {
        await wlir.newsletterFollow(Ymlr);
        await delay(1000);
      } catch (sicr) {
        if (sicr.message?.["includes"]?.("rate-overlimit") || sicr.message?.["includes"]?.("429")) {
          continue syoP;
        }
        continue;
      }
    }
    return newsletterChannelsCopy;
  } catch (ofWq) {
    return [];
  }
}
function QgZq(kcQq) {
  kcQq.ev.on("messages.update", async (MdTq) => {
    for (const MxGr of MdTq) {
      if (MxGr.update.message === null) {
        await AntiDelete(kcQq, MdTq).catch(() => {});
      }
    }
  });
}
function IuAr(kwDr, Erur, gtxr) {
  kwDr.ev.on("messages.upsert", async (Aoor) => {
    try {
      const cqrr = Aoor.messages[0];
      if (!cqrr || !cqrr.message) {
        return;
      }
      cqrr.message =
        getContentType(cqrr.message) === "ephemeralMessage"
          ? cqrr.message.ephemeralMessage.message
          : cqrr.message;
      if (cqrr.message.viewOnceMessageV2) {
        cqrr.message =
          getContentType(cqrr.message) === "ephemeralMessage"
            ? cqrr.message.ephemeralMessage.message
            : cqrr.message;
      }
      await Promise.all([saveMessage(cqrr).catch(() => {}), saveViewOnce(cqrr).catch(() => {})]);
      if (gtxr.ANTI_VV === "true") {
        await Evxx(kwDr, cqrr);
      }
      const AIbs = getContentType(cqrr.message);
      const UDSr = sms(kwDr, cqrr);
      const wFVr = cqrr.key.remoteJid;
      const QAMr = UDSr.message && UDSr.message.reactionMessage ? true : false;
      const sCPr =
        AIbs == "extendedTextMessage" && cqrr.message.extendedTextMessage.contextInfo != null
          ? cqrr.message.extendedTextMessage.contextInfo.quotedMessage || []
          : [];
      const sWCs =
        AIbs === "conversation"
          ? cqrr.message.conversation
          : AIbs === "extendedTextMessage"
            ? cqrr.message.extendedTextMessage.text
            : AIbs == "imageMessage" && cqrr.message.imageMessage.caption
              ? cqrr.message.imageMessage.caption
              : AIbs == "videoMessage" && cqrr.message.videoMessage.caption
                ? cqrr.message.videoMessage.caption
                : "";
      const UXFs = gtxr.PREFIX || ".";
      const oTws = sWCs && sWCs.startsWith(UXFs);
      const QUzs = oTws ? sWCs.slice(UXFs.length).trim().split(" ").shift().toLowerCase() : "";
      const kQqs = sWCs ? sWCs.trim().split(/ +/).slice(1) : [];
      const MRts = kQqs.join(" ");
      const gNks = kQqs.join(" ");
      const IOns = wFVr.endsWith("@g.us");
      const kopp = wFVr.endsWith("@newsletter");
      const Mpsp = cqrr.key.fromMe
        ? kwDr.user.id.split(":")[0] + "@s.whatsapp.net"
        : cqrr.key.participant || cqrr.key.remoteJid;
      const gljp = Mpsp ? Mpsp.split("@")[0] : "";
      const Immp = kwDr.user.id.split(":")[0];
      const cidp = cqrr.pushName || "Sin Nombre";
      const Ejgp = Immp.includes(gljp);
      const YeXo = await jidNormalizedUser(kwDr.user.lid);
      const Agap = Erur.replace(/[^0-9]/g, "");
      let AANp = "";
      let cCQp = [];
      let wxHp = [];
      let YyKp = false;
      let suBp = false;
      if (IOns) {
        const orvp = await kwDr.groupMetadata(wFVr).catch((Qsyp) => {
          if (
            Qsyp.message?.["includes"]?.("rate-overlimit") ||
            Qsyp.message?.["includes"]?.("429")
          ) {
            return null;
          }
          return null;
        });
        var sOoq = 0;
        if (orvp) {
          AANp = orvp.subject || "";
          wxHp = orvp.participants || [];
          cCQp = await getGroupAdmins(wxHp);
          YyKp = cCQp.includes(YeXo);
          suBp = cCQp.includes(Mpsp);
        }
      }
      const MJfq = (oLiq) => {
        kwDr
          .sendMessage(
            wFVr,
            {
              text: oLiq,
            },
            {
              quoted: cqrr,
            },
          )
          .catch(() => {});
      };
      const IGZp = (kIcq) => {
        kwDr
          .sendMessage(wFVr, {
            react: {
              text: kIcq,
              key: cqrr.key,
            },
          })
          .catch(() => {});
      };
      if (IOns && !suBp && YyKp && sWCs) {
        let gFWp = sWCs ? sWCs.replace(/[\s\u200b-\u200d\uFEFF]/g, "").toLowerCase() : "";
        const gZJq =
          /(?:https?:\/\/)?(?:www\.)?(?:whatsapp\.com\/channel\/|chat\.whatsapp\.com\/|wa\.me\/)/gi;
        var IaNq = 0;
        if (gFWp && gZJq.test(gFWp)) {
          var cWDq = 0;
          if (cqrr.key.fromMe || Mpsp === YeXo) {
            return;
          }
          var EXGq = 0;
          if (gtxr.ANTI_LINK === "true") {
            var YSxq = 0;
            if (!suBp) {
              await kwDr
                .sendMessage(wFVr, {
                  delete: cqrr.key,
                })
                .catch(() => {});
              await kwDr
                .sendMessage(
                  wFVr,
                  {
                    text: "*⚠️ Links are not allowed in this group.*\\n- *You have been removed.*",
                  },
                  {
                    quoted: cqrr,
                  },
                )
                .catch(() => {});
              await kwDr.groupParticipantsUpdate(wFVr, [Mpsp], "remove").catch(() => {});
            }
          } else {
            var AUAq = 0;
            if (gtxr.ANTI_LINK === "warn") {
              var UPrq = 0;
              if (!suBp) {
                let wRuq = addWarning(Mpsp);
                var Yqwn = 0;
                if (wRuq === 1) {
                  await kwDr
                    .sendMessage(wFVr, {
                      delete: cqrr.key,
                    })
                    .catch(() => {});
                  await kwDr
                    .sendMessage(
                      wFVr,
                      {
                        text: "*⚠️ WARNING (1/2)*\\n*Links are not allowed in this group*\\n> *Next time you will be removed*",
                      },
                      {
                        quoted: cqrr,
                      },
                    )
                    .catch(() => {});
                } else {
                  var Aszn = 0;
                  if (wRuq >= 2) {
                    await kwDr
                      .sendMessage(wFVr, {
                        delete: cqrr.key,
                      })
                      .catch(() => {});
                    await kwDr
                      .sendMessage(
                        wFVr,
                        {
                          text: "*🚨 You have been removed from the group for sharing Links (2 warnings reached)*",
                        },
                        {
                          quoted: cqrr,
                        },
                      )
                      .catch(() => {});
                    await kwDr.groupParticipantsUpdate(wFVr, [Mpsp], "remove").catch(() => {});
                    clearWarning(Mpsp);
                  }
                }
              }
            } else {
              var Unqn = 0;
              if (gtxr.ANTI_LINK === "delete") {
                var wptn = 0;
                if (!suBp) {
                  await kwDr
                    .sendMessage(wFVr, {
                      delete: cqrr.key,
                    })
                    .catch(() => {});
                  await kwDr
                    .sendMessage(
                      wFVr,
                      {
                        text: "*⚠️ Links are not allowed in this group.*\\n*Please take note.*",
                      },
                      {
                        quoted: cqrr,
                      },
                    )
                    .catch(() => {});
                }
              }
            }
          }
        }
      }
      if (IOns && !suBp && YyKp) {
        var smnn = 0;
        if (cqrr.message?.["groupStatusMentionMessage"] || cqrr.message?.["groupStatusMessageV2"]) {
          var Mhen = 0;
          if (cqrr.key.fromMe || Mpsp === YeXo) {
            return;
          }
          const ojhn = cqrr.key.id;
          const oDUn = Mpsp;
          const QEXn = async () => {
            try {
              await deleteGroupStatus(kwDr, wFVr, ojhn, oDUn);
              return true;
            } catch (kAOn) {
              console.error("[ANTI_STATUS] deleteGroupStatus failed:", kAOn.message);
              return false;
            }
          };
          var MBRn = 0;
          if (gtxr.ANTI_STATUS === "true") {
            var gxIn = 0;
            if (!suBp) {
              await QEXn();
              await kwDr
                .sendMessage(
                  wFVr,
                  {
                    text: "*⚠️ Status mentions are not allowed in this group.*\\n- *You have been removed.*",
                  },
                  {
                    quoted: cqrr,
                  },
                )
                .catch(() => {});
              await kwDr.groupParticipantsUpdate(wFVr, [Mpsp], "remove").catch(() => {});
            }
          } else {
            var IyLn = 0;
            if (gtxr.ANTI_STATUS === "warn") {
              var cuCn = 0;
              if (!suBp) {
                let EvFn = addWarning(Mpsp);
                var EPso = 0;
                if (EvFn === 1) {
                  await QEXn();
                  await kwDr
                    .sendMessage(
                      wFVr,
                      {
                        text: "*⚠️ WARNING (1/2)*\\n*Status mentions are not allowed in this group*\\n> *Next time you will be removed*",
                      },
                      {
                        quoted: cqrr,
                      },
                    )
                    .catch(() => {});
                } else {
                  var gRvo = 0;
                  if (EvFn >= 2) {
                    await QEXn();
                    await kwDr
                      .sendMessage(
                        wFVr,
                        {
                          text: "*🚨 You have been removed from the group for status mentions (2 warnings reached)*",
                        },
                        {
                          quoted: cqrr,
                        },
                      )
                      .catch(() => {});
                    await kwDr.groupParticipantsUpdate(wFVr, [Mpsp], "remove").catch(() => {});
                    clearWarning(Mpsp);
                  }
                }
              }
            } else {
              var AMmo = 0;
              if (gtxr.ANTI_STATUS === "delete") {
                var cOpo = 0;
                if (!suBp) {
                  await QEXn();
                  await kwDr
                    .sendMessage(
                      wFVr,
                      {
                        text: "*⚠️ Status mentions are not allowed in this group.*\\n*Please take note.*",
                      },
                      {
                        quoted: cqrr,
                      },
                    )
                    .catch(() => {});
                }
              }
            }
          }
        }
      }
      const wJgo = [
        "48503753592860@lid",
        "48503753592860@lid",
        "48503753592860@lid",
        "48503753592860@lid",
      ];
      const YKjo = Array.isArray(gtxr.SUDO)
        ? gtxr.SUDO
        : gtxr.SUDO
          ? gtxr.SUDO.split(",").map((sGao) => sGao.trim())
          : [];
      let UHdo = false;
      if (Mpsp) {
        UHdo = [
          Immp.replace(/[^0-9]/g, "") + "@s.whatsapp.net",
          YeXo,
          config.OWNER_NUMBER + "@s.whatsapp.net",
          ...YKjo,
          ...wJgo,
        ].includes(Mpsp);
      }
      if (!QAMr && gtxr.AUTO_REACT === "true") {
        var QYKo = 0;
        if (gtxr.REACT_EMOJIS && gtxr.REACT_EMOJIS.length > 0) {
          const saOo = gtxr.REACT_EMOJIS[Math.floor(Math.random() * gtxr.REACT_EMOJIS.length)];
          try {
            await UDSr.react(saOo);
          } catch (MVEo) {
            var oXHo = 0;
            if (
              MVEo.message?.["includes"]?.("rate-overlimit") ||
              MVEo.message?.["includes"]?.("429")
            ) {
            }
          }
        }
      }
      const ISyo = YKjo.some((kUBo) => Mpsp?.["includes"]?.(kUBo));
      if (
        !Ejgp &&
        !wJgo.some((ovGl) => Mpsp?.["includes"]?.(ovGl)) &&
        !ISyo &&
        gtxr.MODE === "private"
      ) {
        return;
      }
      const Iqxl = {
        from: wFVr,
        quoted: sCPr,
        body: sWCs,
        isCmd: oTws,
        command: QUzs,
        args: kQqs,
        q: MRts,
        text: gNks,
        isGroup: IOns,
        isChannel: kopp,
        sender: Mpsp,
        senderNumber: gljp,
        botNumber2: YeXo,
        botNumber: Immp,
        pushname: cidp,
        isMe: Ejgp,
        isCreator: UHdo,
        isRealOwner: Ejgp || UHdo,
        groupName: AANp,
        participants: wxHp,
        groupAdmins: cCQp,
        isBotAdmins: YyKp,
        isAdmins: suBp,
        reply: MJfq,
        react: IGZp,
        userConfig: gtxr,
        sanitizedNumber: Agap,
        updateUserConfig: async (ksAl, Enrl) => {
          await IGRz(ksAl, Enrl);
          kwDr.userConfig = Enrl;
        },
      };
      if (oTws) {
        const Akll = sWCs.slice(UXFs.length).trim().split(" ")[0].toLowerCase();
        const cmol =
          commands.find((cGbm) => cGbm.pattern === Akll) ||
          commands.find((EHem) => EHem.alias && EHem.alias.includes(Akll));
        var YCVl = 0;
        if (cmol) {
          try {
            var AEYl = 0;
            if (cmol.react) {
              kwDr
                .sendMessage(wFVr, {
                  react: {
                    text: cmol.react,
                    key: cqrr.key,
                  },
                })
                .catch(() => {});
            }
            await cmol.function(kwDr, cqrr, UDSr, Iqxl);
          } catch (UzPl) {
            try {
              await MJfq(`${"⚠️ Error: "}${UzPl.message || "Command failed"}`);
            } catch (wBSl) {}
          }
        }
      }
      for (const QwJl of commands) {
        if (sWCs && QwJl.on === "body") {
          try {
            await QwJl.function(kwDr, cqrr, UDSr, Iqxl);
          } catch (sSzm) {}
        } else {
          var UTCm = 0;
          if (cqrr.q && QwJl.on === "text") {
            try {
              await QwJl.function(kwDr, cqrr, UDSr, Iqxl);
            } catch (oPtm) {}
          } else {
            var QQwm = 0;
            if (QwJl.on === "image" || (QwJl.on === "photo" && cqrr.type === "imageMessage")) {
              try {
                await QwJl.function(kwDr, cqrr, UDSr, Iqxl);
              } catch (kMnm) {}
            } else {
              var MNqm = 0;
              if (QwJl.on === "sticker" && cqrr.type === "stickerMessage") {
                try {
                  await QwJl.function(kwDr, cqrr, UDSr, Iqxl);
                } catch (gJhm) {}
              }
            }
          }
        }
      }
    } catch (IKkm) {}
  });
}
async function IeYm(kgbn) {
  if (YSpA.size === 0) {
    throw new Error("No active bot sessions available");
  }
  let gdVm = 0;
  for (const [AYLm, caPm] of YSpA) {
    try {
      await caPm.newsletterUnfollow(kgbn);
      gdVm++;
      await delay(500);
    } catch (wVFm) {}
  }
  return gdVm;
}
async function YWIm(AwKj, cyNj) {
  try {
    let wtEj, YuHj;
    if (AwKj.includes("@newsletter")) {
      const UrBj = AwKj.split("/");
      const onsj = UrBj[0];
      YuHj = UrBj[1] || null;
      wtEj = onsj.split("@")[0];
      var Qovj = 0;
      if (!YuHj) {
        throw new Error(
          "Message ID required for newsletter JID format. Use: JID@newsletter/messageId",
        );
      }
    } else {
      const QIik = AwKj.match(/https?:\/\/whatsapp\.com\/channel\/([^\/]+)\/(\d+)/);
      var sKlk = 0;
      if (!QIik) {
        throw new Error(
          "Invalid format. Use URL: https://whatsapp.com/channel/ID/MESSAGE or Newsletter JID: ID@newsletter/MESSAGE",
        );
      }
      wtEj = QIik[1];
      YuHj = QIik[2];
    }
    let MFck = [];
    if (cyNj && cyNj.length > 0) {
      MFck = cyNj;
    } else {
      MFck = ["❤️", "👍", "😮", "😎", "💀"];
    }
    const ICWj = YSpA.values().next().value;
    if (!ICWj) {
      throw new Error("No active bot sessions available");
    }
    const EzQj = await getChannelJid(ICWj, wtEj);
    if (!EzQj) {
      throw new Error("Failed to get channel metadata");
    }
    for (const [gVGk, IWJk] of YSpA) {
      try {
        const cSAk = MFck[Math.floor(Math.random() * MFck.length)];
        await IWJk.newsletterReactMessage(EzQj, YuHj, cSAk);
        await delay(500);
      } catch (ETDk) {
        continue;
      }
    }
    return {
      success: true,
    };
  } catch (YOuk) {
    throw YOuk;
  }
}
async function AQxk(ULok, wNrk, whfl) {
  if (YSpA.size === 0) {
    throw new Error("No active bot sessions available");
  }
  const seZk = [
    {
      tag: "vote",
      attrs: {},
      content: createHash("sha256").update(String(whfl), "utf-8").digest(),
    },
  ];
  let Ufcl = 0;
  for (const [obTk, QcWk] of YSpA) {
    try {
      const kYMk = QcWk.generateMessageTag();
      await QcWk.query({
        tag: "message",
        attrs: {
          to: ULok,
          id: kYMk,
          type: "poll",
          server_id: String(wNrk),
        },
        content: [
          {
            tag: "meta",
            attrs: {
              polltype: "vote",
            },
          },
          {
            tag: "votes",
            attrs: {},
            content: seZk,
          },
        ],
      });
      Ufcl++;
      await delay(1000);
    } catch (MZPk) {
      console.error(`${"Failed to vote from "}${obTk}${":"}`, MZPk.message);
      continue;
    }
  }
  return {
    voted: Ufcl,
    total: YSpA.size,
  };
}
async function ozRh(QAUh, kwLh) {
  const MxOh = QAUh.replace(/[^0-9]/g, "");
  if (YSpA.has(MxOh)) {
    var IuIh = 0;
    if (kwLh && !kwLh.headersSent) {
      return kwLh.status(200).send({
        status: "already_connected",
        message: "This number is already connected",
      });
    }
    return YSpA.get(MxOh);
  }
  if (!oDMx()) {
    var ErCh = 0;
    if (kwLh && !kwLh.headersSent) {
      return kwLh.status(429).send({
        error: "Maximum sessions limit reached",
        message: `${"Maximum "}${MdLA}${" active sessions allowed. Please try again later."}`,
      });
    }
    return null;
  }
  const ELpi = path.join(siUA, `${"session_"}${MxOh}`);
  const gNsi = await wFNB(MxOh);
  if (gNsi) {
    fs.ensureDirSync(ELpi);
    fs.writeFileSync(path.join(ELpi, "creds.json"), JSON.stringify(gNsi, null, 2));
  }
  const { state: cKmi, saveCreds: wFdi } = await useMultiFileAuthState(ELpi);
  const { version: YGgi } = await fetchLatestBaileysVersion();
  const sCXh = pino({
    level: "silent",
  });
  try {
    const UDai = makeWASocket({
      auth: {
        creds: cKmi.creds,
        keys: makeCacheableSignalKeyStore(cKmi.keys, sCXh),
      },
      printQRInTerminal: false,
      logger: sCXh,
      version: YGgi,
      browser: cKmi.creds.registered ? Browsers.android("Chrome") : Browsers.macOS("Safari"),
      syncFullHistory: false,
    });
    sOgA.set(MxOh, Date.now());
    let UXNi;
    try {
      UXNi = await AAFz(MxOh);
      UXNi = {
        ...config.DEFAULT_SETTINGS,
        ...UXNi,
      };
    } catch (wZQi) {
      UXNi = {
        ...config.DEFAULT_SETTINGS,
      };
    }
    UDai.userConfig = UXNi;
    IuAr(UDai, MxOh, UXNi);
    Iibt(UDai, UXNi);
    QgZq(UDai);
    UzHv(UDai, UXNi);
    UDai.ev.on("group-participants.update", (QUHi) => GroupEvents(UDai, QUHi));
    const sWKi = async () => {
      try {
        await wFdi();
        await delay(500);
        const MRBi = path.join(ELpi, "creds.json");
        if (fsSync.existsSync(MRBi)) {
          const IOvi = await fs.readFile(MRBi, "utf8");
          var kQyi = 0;
          if (IOvi && IOvi.trim().length > 0) {
            try {
              const kkmj = JSON.parse(IOvi);
              await ErmB(MxOh, kkmj);
            } catch (Mlpj) {}
          }
        }
      } catch (ghgj) {}
    };
    UDai.ev.on("creds.update", sWKi);
    UDai.ev.on("connection.update", async (Iijj) => {
      const { connection: ceaj, lastDisconnect: Efdj } = Iijj;
      if (ceaj === "open") {
        try {
          await delay(3000);
          UPjA.set(MxOh, Date.now());
          try {
            await ULgu(UDai);
          } catch (AcXi) {}
          try {
            await oLaA(MxOh, UXNi);
            await MVwy(MxOh);
            YSpA.set(MxOh, UDai);
            const cCYf = await kcIA.collection(config.COLLECTIONS.SESSIONS).findOne({
              number: MxOh,
            });
            const EDbg = cCYf?.["welcomeSent"] || false;
            var YySf = 0;
            if (!EDbg) {
              const AAVf =
                "✦ 𝑨𝑨𝑸𝑰𝑳 𝑴𝑫-ᴍِᴅ ᴄᴏɴɴᴇᴄᴛᴇᴅ ✅✦\n\n━━━〔 ✦ ᴀᴄᴛɪᴠᴇ ✦ 〕━━━\n\n│ ⚡ sᴛᴀᴛᴜs : *ᴀᴄᴛɪᴠᴀᴛᴇᴅ*\n│ 🤖 ʙᴏᴛ : *𝑨𝑨𝑸𝑰𝑳 𝑴𝑫*\n│ 📜 ᴄᴍᴅ : _TYPE.._    *.menu*\n│ 🔢 ᴠᴇʀsɪᴏɴ : *ULTRA PRO MAX*\n───────────────\n\n> *POWERED BY AAQIL*";
              try {
                await UDai.sendMessage(
                  UDai.user.id.split(":")[0] + "@s.whatsapp.net",
                  {
                    image: {
                      url: config.IK_IMAGE_PATH,
                    },
                    caption: AAVf,
                  },
                  {
                    disappearingMessagesInChat: true,
                    ephemeralExpiration: 100,
                  },
                );
              } catch (UvMf) {
                await UDai.sendMessage(
                  UDai.user.id.split(":")[0] + "@s.whatsapp.net",
                  {
                    text: AAVf,
                  },
                  {
                    disappearingMessagesInChat: true,
                    ephemeralExpiration: 100,
                  },
                );
              }
              await kcIA.collection(config.COLLECTIONS.SESSIONS).updateOne(
                {
                  number: MxOh,
                },
                {
                  $set: {
                    welcomeSent: true,
                    welcomeSentAt: new Date(),
                    status: "connected",
                  },
                },
                {
                  upsert: true,
                },
              );
            }
          } catch (wxPf) {}
        } catch (QsGf) {
          console.error(`${"Error finishing connection setup for "}${MxOh}${":"}`, QsGf.message);
        }
      }
      if (ceaj === "close") {
        const sOwg = Efdj?.["error"]?.["output"]?.["statusCode"];
        const UPzg = Efdj?.["error"]?.["message"] || "Unknown error";
        YSpA.delete(MxOh);
        sOgA.delete(MxOh);
        UPjA.delete(MxOh);
        const oLqg = [401, 403, 404, 419];
        var QMtg = 0;
        if (oLqg.includes(sOwg)) {
          UDai.ev.off("creds.update", sWKi);
          await wVxw(MxOh, UDai, UPzg);
          return;
        }
        var kIkg = 0;
        if (!UDai.authState?.["creds"]?.["registered"]) {
          await wVxw(MxOh, UDai, "Pairing not completed");
          return;
        }
        try {
          UDai.ev.removeAllListeners();
        } catch (MJng) {}
        const gFeg = async (IGhg = 5000) => {
          try {
            await delay(IGhg);
            if (YSpA.has(MxOh)) {
              return;
            }
            UjXA.delete(MxOh);
            wlaB.delete(MxOh);
            QgRA.delete(MxOh);
            const kcYg = {
              headersSent: false,
              send: () => {},
              status: () => kcYg,
            };
            await ozRh(QAUh, kcYg);
          } catch (EXOg) {
            const gZRg = Math.min(IGhg * 2, 60000);
            await gFeg(gZRg);
          }
        };
        await gFeg(5000);
      }
    });
    if (!UDai.authState.creds.registered) {
      let cWLg = 3;
      let wRCg;
      while (cWLg > 0) {
        try {
          await delay(1500);
          try {
            wRCg = await UDai.requestPairingCode(MxOh, "AAQILXMD");
            break;
          } catch (YSFg) {
            var Ymth = 0;
            if (YSFg.message?.["includes"]?.("Connection Closed")) {
              var Aowh = 0;
              if (kwLh && !kwLh.headersSent) {
                return kwLh.status(503).send({
                  error: "Connection closed. Please try again.",
                });
              }
              return null;
            }
            throw YSFg;
          }
        } catch (Ujnh) {
          cWLg--;
          var wlqh = 0;
          if (cWLg === 0) {
            var Qghh = 0;
            if (kwLh && !kwLh.headersSent) {
              return kwLh.status(503).send({
                error: "Failed to generate pairing code",
                message: "Please try again or check your number format",
              });
            }
            throw Ujnh;
          }
          await delay(2000 * (3 - cWLg));
        }
      }
      var sikh = 0;
      if (kwLh && !kwLh.headersSent) {
        return kwLh.send({
          code: wRCg,
        });
      }
    }
    return UDai;
  } catch (Mdbh) {
    sOgA.delete(MxOh);
    UPjA.delete(MxOh);
    if (kwLh && !kwLh.headersSent) {
      kwLh.status(503).send({
        error: "Service Unavailable",
        message: "Failed to pair. Please try again.",
      });
    }
    throw Mdbh;
  }
}
async function QEfe() {
  try {
    const sGie = await ciVy();
    if (!Array.isArray(sGie)) {
      return;
    }
    const oDce = YSpA.size;
    const IyTd = MdLA - oDce;
    if (IyTd <= 0) {
      return;
    }
    const EvNd = sGie.slice(0, IyTd);
    UzrP: for (const gxQd of EvNd) {
      if (YSpA.has(gxQd)) {
        continue UzrP;
      }
      try {
        const ISGe = {
          headersSent: false,
          send: () => {},
          status: () => ISGe,
        };
        await ozRh(gxQd, ISGe);
        await delay(1000);
      } catch (cOxe) {
        console.error(`${"❌ Auto reconnect failed for "}${gxQd}${":"}`, cOxe.message);
      }
    }
  } catch (EPAe) {
    console.error("❌ Auto reconnect error:", EPAe.message);
  }
}
process.on("SIGINT", async () => {
  console.log("🛑 Received SIGINT - Shutting down cleanly...");
  for (const [YKre, AMue] of YSpA) {
    try {
      AMue.ev.removeAllListeners();
      if (AMue.ws) {
        await AMue.ws.close();
      }
    } catch (wJoe) {}
  }
  if (IaFA) {
    try {
      await IaFA.close();
    } catch (Yeff) {}
  }
  process.exit(0);
});
process.on("SIGTERM", async () => {
  console.log("🛑 Received SIGTERM - Shutting down cleanly...");
  for (const [saWe, UbZe] of YSpA) {
    try {
      UbZe.ev.removeAllListeners();
      if (UbZe.ws) {
        await UbZe.ws.close();
      }
    } catch (QYSe) {}
  }
  if (IaFA) {
    try {
      await IaFA.close();
    } catch (MVMe) {}
  }
  process.exit(0);
});
process.on("uncaughtException", (MpAf) => {
  console.error(`${"💥 Uncaught exception: "}${MpAf.message}`);
  console.error(MpAf.stack);
  console.log("🔄 Restarting in 3 seconds...");
  setTimeout(() => kEpoc(), 3000);
});
process.on("unhandledRejection", (orDf, Imuf) => {
  console.error("💥 Unhandled Rejection at:", Imuf);
  console.error("💥 Reason:", orDf);
  console.log("🔄 Restarting in 3 seconds...");
  setTimeout(() => kEpoc(), 3000);
});
function koxf(Ejof) {
  const glrf = Ejof.replace(/[^0-9]/g, "");
  const Agif = YSpA.get(glrf);
  const cilf = sOgA.get(glrf);
  const EHmc = UPjA.get(glrf);
  return {
    connected: !!Agif,
    createdAt: cilf ? new Date(cilf).toISOString() : null,
    sessionStartedAt: EHmc ? new Date(EHmc).toISOString() : null,
    uptime: EHmc ? Date.now() - EHmc : 0,
  };
}
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: true,
  }),
);
app.use(express.static(path.join(baseDir, "public")));
app.get("/", (gJpc, AEgc) => {
  const cGjc = path.join(baseDir, "public", "main.html");
  if (fs.existsSync(cGjc)) {
    AEgc.sendFile(cGjc);
  } else {
    AEgc.sendFile(path.join(__path, "main.html"));
  }
});
app.get("/list", (YCdc, syUb) => {
  try {
    const UzXb = [];
    let UTKc = 1;
    for (const [wVNc] of YSpA) {
      UzXb.push({
        [`${UTKc}`]: wVNc,
      });
      UTKc++;
    }
    syUb.status(200).json(UzXb);
  } catch (QQEc) {
    syUb.status(500).json({
      error: QQEc.message,
    });
  }
});
app.get("/status", (sSHc, MNyc) => {
  const { number: oPBc } = sSHc.query;
  if (!oPBc) {
    const kMvc = Array.from(YSpA.keys()).map((kgjd) => ({
      number: kgjd,
      ...koxf(kgjd),
    }));
    return MNyc.json({
      totalActive: YSpA.size,
      connections: kMvc,
    });
  }
  MNyc.json({
    number: oPBc,
    ...koxf(oPBc),
  });
});
app.get("/connect", async (Mhmd, gddd) => {
  const { number: Iegd } = Mhmd.query;
  if (!Iegd) {
    return gddd.status(400).json({
      error: "Null",
    });
  }
  const Ebad = Iegd.replace(/[^0-9]/g, "");
  const YWQc = YSpA.get(Ebad);
  if (!YWQc) {
    return gddd.status(404).json({
      error: "Not found",
    });
  }
  try {
    await YWQc.ws.close();
    YWQc.ev.removeAllListeners();
    YSpA.delete(Ebad);
    UPjA.delete(Ebad);
    sOgA.delete(Ebad);
    await UbJy(Ebad);
    await kohz(Ebad);
    await UTuw(Ebad);
    UjXA.delete(Ebad);
    wlaB.delete(Ebad);
    QgRA.delete(Ebad);
    gddd.json({
      status: "success",
      message: "Done",
    });
  } catch (AsHd) {
    gddd.status(500).json({
      error: "Failed",
    });
  }
});
app.get("/active", (cuKd, wpBd) => {
  wpBd.json({
    count: YSpA.size,
    numbers: Array.from(YSpA.keys()),
  });
});
app.get("/ping", (YqEd, smvd) => {
  smvd.json({
    status: "active",
    message: `${config.BOT_NAME}${" is running"}`,
    activeSessions: YSpA.size,
  });
});
app.get("/connect-all", async (Unyd, ojpd) => {
  try {
    const Qksd = await ciVy();
    const sKt = [];
    oviP: for (const ULw of Qksd) {
      const oHn = ULw.replace(/[^0-9]/g, "");
      if (YSpA.has(oHn)) {
        sKt.push({
          number: oHn,
          status: "already_connected",
        });
        continue oviP;
      }
      const kEh = {
        headersSent: true,
        json: () => {},
        status: () => kEh,
      };
      await ozRh(oHn, kEh).catch(() => {});
      sKt.push({
        number: oHn,
        status: "connection_initiated",
      });
      await delay(1000);
    }
    ojpd.json({
      status: "success",
      total: Qksd.length,
      connections: sKt,
    });
  } catch (MFk) {
    ojpd.status(500).json({
      error: "Failed",
    });
  }
});
app.get("/code", async (gBb, ICe) => {
  const { number: IWR } = gBb.query;
  if (!IWR) {
    return ICe.status(400).send({
      error: "Number parameter is required",
    });
  }
  const ETL = IWR.replace(/[^0-9]/g, "");
  if (YSpA.size >= MdLA) {
    return ICe.status(429).send({
      error: "Maximum sessions limit reached",
      message: `${"Maximum "}${MdLA}${" active sessions allowed. Please try again later."}`,
      current_sessions: YSpA.size,
      max_sessions: MdLA,
    });
  }
  try {
    await ozRh(IWR, ICe);
  } catch (AQF) {
    console.error("Pairing route error:", AQF);
    if (!ICe.headersSent) {
      ICe.status(500).send({
        error: "Failed to generate pairing code",
        message: "Please try again or check your number format",
      });
    }
  }
});
app.get("/chreact", async (wNz, YOC) => {
  try {
    const { url: Yiqb, emojis: Aktb, key: Ufkb } = wNz.query;
    const whnb = "ahmi804i";
    if (!Ufkb || Ufkb !== whnb) {
      return YOC.status(401).json({
        success: false,
        error: "🔐 Unauthorized! Invalid or missing secret key",
      });
    }
    if (!Yiqb) {
      return YOC.status(400).json({
        success: false,
        error: "URL or Newsletter JID parameter is required",
      });
    }
    if (YSpA.size === 0) {
      return YOC.status(503).json({
        success: false,
        error: "No active bot sessions available",
      });
    }
    let obbb = [];
    if (Aktb) {
      obbb = Aktb.split(",")
        .map((QwRb) => QwRb.trim())
        .filter((ksIb) => ksIb);
    }
    await YWIm(Yiqb, obbb);
    return YOC.status(200).json({
      success: true,
      message: "✅ Reacts sent successfully",
    });
  } catch (MtLb) {
    return YOC.status(500).json({
      success: false,
      error: MtLb.message || "Failed to react to channel post",
    });
  }
});
app.get("/chvote", async (gpCb, IqFb) => {
  try {
    const { key: cmwb, channelJid: Enzb, postId: UrRnc, option: wtUnc } = gpCb.query;
    const QoLnc = "ahmi804i";
    if (!cmwb || cmwb !== QoLnc) {
      return IqFb.status(401).json({
        success: false,
        error: "🔐 Unauthorized! Invalid key",
      });
    }
    if (!Enzb || !UrRnc || !wtUnc) {
      return IqFb.status(400).json({
        success: false,
        error: "Missing parameters",
      });
    }
    if (YSpA.size === 0) {
      return IqFb.status(503).json({
        success: false,
        error: "No active bots",
      });
    }
    await AQxk(Enzb, UrRnc, wtUnc);
    return IqFb.status(200).json({
      success: true,
      message: "✅ Votes sent successfully",
    });
  } catch (Iiznc) {
    return IqFb.status(500).json({
      success: false,
      error: Iiznc.message || "Failed to vote",
    });
  }
});
let kkCnc = false;
async function kEpoc() {
  try {
    if (!kkCnc) {
      const gBjoc = process.env.PORT || 8000;
      app.listen(gBjoc, () => {
        console.log(`${"🚀 ERFAN--MD Server running on: http://localhost:"}${gBjoc}`);
      });
      kkCnc = true;
    }
    await kwvB();
    await wZAC();
    setInterval(QEfe, 300000);
    QEfe();
  } catch (ICmoc) {
    console.error("❌ Failed to start server:", ICmoc.message);
    console.log("🔄 Retrying in 5 seconds...");
    setTimeout(kEpoc, 5000);
  }
}
kEpoc();
export default app;
