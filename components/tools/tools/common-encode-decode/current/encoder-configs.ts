/**
 * 统一的编码器配置文件
 * 集中管理所有编码解码工具的配置，避免重复代码
 */

import { EncoderConfig } from "@/components/tools/encoder-decoder-tool";

type EncoderConfigFactory = (t: (key: string) => string) => EncoderConfig;

/**
 * Base32 编码解码配置
 */
export const base32Config: EncoderConfigFactory = (t) => ({
  slug: "base32-encode-decode",
  encode: (input, options) => {
    try {
      const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
      const bytes = new TextEncoder().encode(input);
      let bits = "";

      // Convert bytes to bits
      for (let i = 0; i < bytes.length; i++) {
        bits += bytes[i].toString(2).padStart(8, '0');
      }

      // Pad to multiple of 5
      while (bits.length % 5 !== 0) {
        bits += '0';
      }

      // Convert 5-bit chunks to Base32
      let result = "";
      for (let i = 0; i < bits.length; i += 5) {
        const chunk = bits.substr(i, 5);
        result += alphabet[parseInt(chunk, 2)];
      }

      // Add padding
      if (!options.noPadding) {
        while (result.length % 8 !== 0) {
          result += '=';
        }
      }

      return result;
    } catch (e) {
      throw new Error("Encoding failed");
    }
  },
  decode: (input, options) => {
    try {
      const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
      let str = input.trim().toUpperCase().replace(/=+$/, '');
      let bits = "";

      // Convert Base32 to bits
      for (let i = 0; i < str.length; i++) {
        const val = alphabet.indexOf(str[i]);
        if (val === -1) {
          throw new Error("Invalid character in Base32 string");
        }
        bits += val.toString(2).padStart(5, '0');
      }

      // Remove padding bits
      bits = bits.substr(0, Math.floor(bits.length / 8) * 8);

      // Convert bits to bytes
      const bytes = [];
      for (let i = 0; i < bits.length; i += 8) {
        bytes.push(parseInt(bits.substr(i, 8), 2));
      }

      return new TextDecoder().decode(new Uint8Array(bytes));
    } catch (e: any) {
      throw new Error("Decoding failed: " + (e.message || "Invalid Base32 input"));
    }
  },
  options: [
    {
      name: t('noPadding') || "No Padding",
      key: "noPadding",
      type: "switch",
      default: false
    }
  ],
  examples: [
    { input: "Hello World", encoded: "JBSWY3DPEBLW64TMMQ======" },
    { input: "Base32", encoded: "IJQXGZJTGI======" }
  ]
});

/**
 * Base58 编码解码配置
 */
export const base58Config: EncoderConfigFactory = (t) => ({
  slug: "base58-encode-decode",
  encode: (input, options) => {
    try {
      const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
      const bytes = new TextEncoder().encode(input);

      // Convert to BigInt
      let num = BigInt(0);
      for (let i = 0; i < bytes.length; i++) {
        num = num * BigInt(256) + BigInt(bytes[i]);
      }

      // Convert to Base58
      let result = "";
      while (num > 0) {
        const remainder = Number(num % BigInt(58));
        result = alphabet[remainder] + result;
        num = num / BigInt(58);
      }

      // Add leading '1' for each leading zero byte
      for (let i = 0; i < bytes.length && bytes[i] === 0; i++) {
        result = '1' + result;
      }

      return result || '1';
    } catch (e) {
      throw new Error("Encoding failed");
    }
  },
  decode: (input, options) => {
    try {
      const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
      const str = input.trim();

      // Convert from Base58 to BigInt
      let num = BigInt(0);
      for (let i = 0; i < str.length; i++) {
        const digit = alphabet.indexOf(str[i]);
        if (digit === -1) {
          throw new Error("Invalid character in Base58 string");
        }
        num = num * BigInt(58) + BigInt(digit);
      }

      // Convert to bytes
      const bytes = [];
      while (num > 0) {
        bytes.unshift(Number(num % BigInt(256)));
        num = num / BigInt(256);
      }

      // Add leading zero bytes
      for (let i = 0; i < str.length && str[i] === '1'; i++) {
        bytes.unshift(0);
      }

      return new TextDecoder().decode(new Uint8Array(bytes));
    } catch (e: any) {
      throw new Error("Decoding failed: " + (e.message || "Invalid Base58 input"));
    }
  },
  examples: [
    { input: "Hello World", encoded: "JxF12TrwUP45BMd" },
    { input: "Base58", encoded: "2m4S7bx7Y" }
  ]
});

/**
 * Base64 编码解码配置
 */
export const base64Config: EncoderConfigFactory = (t) => ({
  slug: "base64-encode-decode",
  encode: (input, options) => {
    try {
      // Standard Base64 encode handling UTF-8
      const utf8Bytes = encodeURIComponent(input).replace(/%([0-9A-F]{2})/g,
        function (match, p1) {
          return String.fromCharCode(parseInt(p1, 16));
        });
      let result = btoa(utf8Bytes);

      if (options.urlSafe) {
        result = result.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      }
      return result;
    } catch (e) {
      throw new Error("Encoding failed");
    }
  },
  decode: (input, options) => {
    try {
      let str = input.trim();
      if (options.urlSafe) {
        str = str.replace(/-/g, '+').replace(/_/g, '/');
        while (str.length % 4) str += '=';
      }

      const decoded = atob(str);
      const result = decodeURIComponent(decoded.split('').map(function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));

      return result;
    } catch (e) {
      throw new Error("Decoding failed: Invalid Base64 input");
    }
  },
  options: [
    {
      name: t('urlSafe') || "URL Safe",
      key: "urlSafe",
      type: "switch",
      default: false
    }
  ],
  examples: [
    { input: "Hello World", encoded: "SGVsbG8gV29ybGQ=" },
    { input: "你好", encoded: "5L2g5aW9" }
  ]
});

/**
 * URL 编码解码配置
 */
export const urlConfig: EncoderConfigFactory = (t) => ({
  slug: "url-encode-decode",
  encode: (input, options) => {
    try {
      if (options.encodeComponent) {
        return encodeURIComponent(input);
      } else {
        return encodeURI(input);
      }
    } catch (e) {
      throw new Error("Encoding failed");
    }
  },
  decode: (input, options) => {
    try {
      if (options.encodeComponent) {
        return decodeURIComponent(input);
      } else {
        return decodeURI(input);
      }
    } catch (e) {
      throw new Error("Decoding failed: Invalid URL encoding");
    }
  },
  options: [
    {
      name: t('encodeAll') || "Encode Component",
      key: "encodeComponent",
      type: "switch",
      default: true
    }
  ],
  examples: [
    { input: "https://example.com/search?q=你好", encoded: "https%3A%2F%2Fexample.com%2Fsearch%3Fq%3D%E4%BD%A0%E5%A5%BD" }
  ]
});

/**
 * HTML 实体编码解码配置
 */
export const htmlConfig: EncoderConfigFactory = (t) => ({
  slug: "html-encode-decode",
  encode: (input, options) => {
    try {
      if (typeof document !== 'undefined') {
        const div = document.createElement('div');
        div.innerText = input;
        return div.innerHTML;
      }
      // Fallback for SSR or if document is missing
      return input.replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    } catch (e) {
      throw new Error("Encoding failed");
    }
  },
  decode: (input, options) => {
    try {
      if (typeof document !== 'undefined') {
        const div = document.createElement('div');
        div.innerHTML = input;
        return div.innerText;
      }
      // Very basic fallback
      return input.replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, "\"")
        .replace(/&#039;/g, "'")
        .replace(/&amp;/g, "&");
    } catch (e) {
      throw new Error("Decoding failed");
    }
  },
  options: [],
  examples: [
    { input: "<div class='test'>Hello & World</div>", encoded: "&lt;div class='test'&gt;Hello &amp; World&lt;/div&gt;" }
  ]
});

/**
 * Unicode 编码解码配置
 */
export const unicodeConfig: EncoderConfigFactory = (t) => ({
  slug: "unicode-encode-decode",
  encode: (input, options) => {
    try {
      return input.split('').map(c => {
        const code = c.charCodeAt(0);
        if (code > 127 || options.encodeAll) {
          return '\\u' + ('0000' + code.toString(16)).slice(-4);
        }
        return c;
      }).join('');
    } catch (e) {
      throw new Error("Encoding failed");
    }
  },
  decode: (input, options) => {
    try {
      return input.replace(/\\u([0-9a-fA-F]{4})/g, (match, grp) => {
        return String.fromCharCode(parseInt(grp, 16));
      });
    } catch (e) {
      throw new Error("Decoding failed");
    }
  },
  options: [
    {
      name: t('encodeAll') || "Encode All Characters",
      key: "encodeAll",
      type: "switch",
      default: false
    }
  ],
  examples: [
    { input: "Hello 你好", encoded: "Hello \\u4f60\\u597d" }
  ]
});

/**
 * Escape 编码解码配置
 */
export const escapeConfig: EncoderConfigFactory = (t) => ({
  slug: "escape-encode-decode",
  encode: (input, options) => {
    return escape(input);
  },
  decode: (input, options) => {
    return unescape(input);
  },
  options: [],
  examples: [
    { input: "Hello World!", encoded: "Hello%20World%21" }
  ]
});

/**
 * ASCII 编码解码配置
 */
export const asciiConfig: EncoderConfigFactory = (t) => ({
  slug: "ascii-encode-decode",
  encode: (input, options) => {
    try {
      return input.split('').map(c => c.charCodeAt(0).toString()).join(' ');
    } catch (e) {
      throw new Error("Encoding failed");
    }
  },
  decode: (input, options) => {
    try {
      return input.trim().split(/\s+/).map(code => String.fromCharCode(parseInt(code))).join('');
    } catch (e) {
      throw new Error("Decoding failed");
    }
  },
  options: [],
  examples: [
    { input: "Hello", encoded: "72 101 108 108 111" }
  ]
});

/**
 * UTF-8 Hex 编码解码配置
 */
export const utf8Config: EncoderConfigFactory = (t) => ({
  slug: "utf8-encode-decode",
  encode: (input, options) => {
    try {
      const bytes = new TextEncoder().encode(input);
      let hex = "";
      for (let i = 0; i < bytes.length; i++) {
        hex += bytes[i].toString(16).toUpperCase().padStart(2, "0") + (options.space ? " " : "");
      }
      return hex.trim();
    } catch (e) {
      throw new Error("Encoding failed");
    }
  },
  decode: (input, options) => {
    try {
      const hex = input.replace(/\s+/g, "");
      if (hex.length % 2 !== 0) throw new Error("Invalid hex string");
      const bytes = new Uint8Array(hex.length / 2);
      for (let i = 0; i < hex.length; i += 2) {
        bytes[i / 2] = parseInt(hex.substring(i, i + 2), 16);
      }
      return new TextDecoder().decode(bytes);
    } catch (e) {
      throw new Error("Decoding failed");
    }
  },
  options: [
    {
      name: t('addSpace') || "Add Spaces",
      key: "space",
      type: "switch",
      default: true
    }
  ],
  examples: [
    { input: "Hello", encoded: "48 65 6C 6C 6F" },
    { input: "你好", encoded: "E4 BD A0 E5 A5 BD" }
  ]
});

/**
 * Punycode 编码解码配置
 */
export const punycodeConfig: EncoderConfigFactory = (t) => ({
  slug: "punycode-encode-decode",
  encode: (input, options) => {
    try {
      // 简单的 Punycode 实现（仅用于演示）
      // 实际项目中建议使用专业库如 punycode.js
      if (!/[^\x00-\x7F]/.test(input)) {
        return input; // 纯 ASCII，无需编码
      }

      // 基础实现：提取 ASCII 部分和非 ASCII 部分
      const ascii = input.replace(/[^\x00-\x7F]/g, '');
      const nonAscii = input.match(/[^\x00-\x7F]/g) || [];

      let result = ascii;
      if (nonAscii.length > 0) {
        result += '-' + nonAscii.map(c => c.charCodeAt(0).toString(36)).join('-');
      }

      return 'xn--' + result;
    } catch (e) {
      throw new Error("Encoding failed");
    }
  },
  decode: (input, options) => {
    try {
      if (!input.startsWith('xn--')) {
        return input;
      }

      const encoded = input.slice(4);
      const parts = encoded.split('-');

      if (parts.length === 1) {
        return parts[0];
      }

      const ascii = parts[0];
      const codes = parts.slice(1).map(code => String.fromCharCode(parseInt(code, 36)));

      // 简单合并（实际 Punycode 有复杂的位置插入算法）
      return ascii + codes.join('');
    } catch (e) {
      throw new Error("Decoding failed");
    }
  },
  options: [],
  examples: [
    { input: "你好世界", encoded: "xn---fiq06l2rdsvf" }
  ]
});

/**
 * URL Hexadecimal 编码解码配置
 */
export const urlHexadecimalConfig: EncoderConfigFactory = (t) => ({
  slug: "url-hexadecimal-encode",
  encode: (input, options) => {
    try {
      const bytes = new TextEncoder().encode(input);
      let result = "";

      for (let i = 0; i < bytes.length; i++) {
        const hex = bytes[i].toString(16).toUpperCase().padStart(2, '0');
        result += options.withoutPercent ? hex : `%${hex}`;
      }

      return result;
    } catch (e) {
      throw new Error("Encoding failed");
    }
  },
  decode: (input, options) => {
    try {
      let str = input.trim();

      if (str.includes('%')) {
        str = str.replace(/%/g, '');
      }

      const bytes = [];
      for (let i = 0; i < str.length; i += 2) {
        const hex = str.substr(i, 2);
        if (!/^[0-9A-Fa-f]{2}$/.test(hex)) {
          throw new Error("Invalid hexadecimal input");
        }
        bytes.push(parseInt(hex, 16));
      }

      return new TextDecoder().decode(new Uint8Array(bytes));
    } catch (e: any) {
      throw new Error("Decoding failed: " + (e.message || "Invalid hexadecimal input"));
    }
  },
  options: [
    {
      name: t('withoutPercent') || "Without %",
      key: "withoutPercent",
      type: "switch",
      default: false
    }
  ],
  examples: [
    { input: "Hello", encoded: "%48%65%6C%6C%6F" },
    { input: "你好", encoded: "%E4%BD%A0%E5%A5%BD" }
  ]
});

/**
 * AAEncode 编码解码配置
 */
export const aaencodeConfig: EncoderConfigFactory = (t) => {
  // AAEncode helper functions
  function aaencode(input: string): string {
    if (!input) return '';

    const b = [
      "(c^_^o)", "(ﾟΘﾟ)", "((o^_^o) - (ﾟΘﾟ))", "(o^_^o)", "(ﾟｰﾟ)",
      "((ﾟｰﾟ) + (ﾟΘﾟ))", "((o^_^o) +(o^_^o))", "((ﾟｰﾟ) + (o^_^o))",
      "((ﾟｰﾟ) + (ﾟｰﾟ))", "((ﾟｰﾟ) + (ﾟｰﾟ) + (ﾟΘﾟ))", "(ﾟДﾟ) .ﾟωﾟﾉ",
      "(ﾟДﾟ) .ﾟΘﾟﾉ", "(ﾟДﾟ) ['c']", "(ﾟДﾟ) .ﾟｰﾟﾉ", "(ﾟДﾟ) .ﾟДﾟﾉ", "(ﾟДﾟ) [ﾟΘﾟ]"
    ];

    let r = "ﾟωﾟﾉ= /｀ｍ´）ﾉ ~┻━┻   //*´∇｀*/ ['_']; o=(ﾟｰﾟ)  =_=3; c=(ﾟΘﾟ) =(ﾟｰﾟ)-(ﾟｰﾟ); ";

    r += "(ﾟДﾟ) =(ﾟΘﾟ)= (o^_^o)/ (o^_^o);" +
      "(ﾟДﾟ)={ﾟΘﾟ: '_' ,ﾟωﾟﾉ : ((ﾟωﾟﾉ==3) +'_') [ﾟΘﾟ] " +
      ",ﾟｰﾟﾉ :(ﾟωﾟﾉ+ '_')[o^_^o -(ﾟΘﾟ)] " +
      ",ﾟДﾟﾉ:((ﾟｰﾟ==3) +'_')[ﾟｰﾟ] }; (ﾟДﾟ) [ﾟΘﾟ] =((ﾟωﾟﾉ==3) +'_') [c^_^o];" +
      "(ﾟДﾟ) ['c'] = ((ﾟДﾟ)+'_') [ (ﾟｰﾟ)+(ﾟｰﾟ)-(ﾟΘﾟ) ];" +
      "(ﾟДﾟ) ['o'] = ((ﾟДﾟ)+'_') [ﾟΘﾟ];" +
      "(ﾟoﾟ)=(ﾟДﾟ) ['c']+(ﾟДﾟ) ['o']+(ﾟωﾟﾉ +'_')[ﾟΘﾟ]+ ((ﾟωﾟﾉ==3) +'_') [ﾟｰﾟ] + " +
      "((ﾟДﾟ) +'_') [(ﾟｰﾟ)+(ﾟｰﾟ)]+ ((ﾟｰﾟ==3) +'_') [ﾟΘﾟ]+" +
      "((ﾟｰﾟ==3) +'_') [(ﾟｰﾟ) - (ﾟΘﾟ)]+(ﾟДﾟ) ['c']+" +
      "((ﾟДﾟ)+'_') [(ﾟｰﾟ)+(ﾟｰﾟ)]+ (ﾟДﾟ) ['o']+" +
      "((ﾟｰﾟ==3) +'_') [ﾟΘﾟ];(ﾟДﾟ) ['_'] =(o^_^o) [ﾟoﾟ] [ﾟoﾟ];" +
      "(ﾟεﾟ)=((ﾟｰﾟ==3) +'_') [ﾟΘﾟ]+ (ﾟДﾟ) .ﾟДﾟﾉ+" +
      "((ﾟДﾟ)+'_') [(ﾟｰﾟ) + (ﾟｰﾟ)]+((ﾟｰﾟ==3) +'_') [o^_^o -ﾟΘﾟ]+" +
      "((ﾟｰﾟ==3) +'_') [ﾟΘﾟ]+ (ﾟωﾟﾉ +'_') [ﾟΘﾟ]; " +
      "(ﾟｰﾟ)+=(ﾟΘﾟ); (ﾟДﾟ)[ﾟεﾟ]='\\\\'; " +
      "(ﾟДﾟ).ﾟΘﾟﾉ=(ﾟДﾟ+ ﾟｰﾟ)[o^_^o -(ﾟΘﾟ)];" +
      "(oﾟｰﾟo)=(ﾟωﾟﾉ +'_')[c^_^o];" +
      "(ﾟДﾟ) [ﾟoﾟ]='\\\"';" +
      "(ﾟДﾟ) ['_'] ( (ﾟДﾟ) ['_'] (ﾟεﾟ+";

    r += "(ﾟДﾟ)[ﾟoﾟ]+ ";

    for (let i = 0; i < input.length; i++) {
      const n = input.charCodeAt(i);
      let t = "(ﾟДﾟ)[ﾟεﾟ]+";

      if (n <= 127) {
        t += n.toString(8).replace(/[0-7]/g, (c) => b[parseInt(c)] + "+ ");
      } else {
        const hex = ("000" + n.toString(16)).slice(-4);
        t += "(oﾟｰﾟo)+ " + hex.replace(/[0-9a-f]/gi, (c) => b[parseInt(c, 16)] + "+ ");
      }

      r += t;
    }

    r += "(ﾟДﾟ)[ﾟoﾟ]) (ﾟΘﾟ)) ('_');";
    return r;
  }

  function aadecode(input: string): string {
    if (!input) return '';

    try {
      let code = input.replace(/\) \('_'\)/, "");
      code = code.replace(/\(ﾟДﾟ\) \['_'\] \(/, "return ");

      const func = new Function(code);
      const result = func();
      return result || '';
    } catch (e: any) {
      throw new Error("Invalid AAEncode format: " + e.message);
    }
  }

  return {
    slug: "aaencode-encode-decode",
    encode: (input, options) => {
      try {
        return aaencode(input);
      } catch (e: any) {
        throw new Error("AAEncode encoding failed: " + e.message);
      }
    },
    decode: (input, options) => {
      try {
        return aadecode(input);
      } catch (e: any) {
        throw new Error("AAEncode decoding failed: " + e.message);
      }
    },
    examples: [
      { input: "Hello", encoded: "ﾟωﾟﾉ= /｀ｍ´）ﾉ ~┻━┻   //*´∇｀*/ ['_']; o=(ﾟｰﾟ)  =_=3; c=(ﾟΘﾟ) =(ﾟｰﾟ)-(ﾟｰﾟ)..." }
    ]
  };
};

/**
 * JJEncode 编码解码配置
 */
export const jjencodeConfig: EncoderConfigFactory = (t) => {
  // JJEncode helper functions
  function jjencode(text: string, gv: string = "$"): string {
    let r = "";
    let n: number;
    const b = ["___", "__$", "_$_", "_$$", "$__", "$_$", "$$_", "$$$", "$___", "$__$", "$_$_", "$_$$", "$$__", "$$_$", "$$$_", "$$$$"];
    let s = "";

    for (let i = 0; i < text.length; i++) {
      n = text.charCodeAt(i);

      if (n === 0x22 || n === 0x5c) {
        s += "\\\\\\" + n.toString(16);
      } else if ((0x21 <= n && n <= 0x2f) || (0x3a <= n && n <= 0x40) || (0x5b <= n && n <= 0x60) || (0x7b <= n && n <= 0x7f)) {
        s += text.charAt(i);
      } else if ((0x30 <= n && n <= 0x39) || (0x61 <= n && n <= 0x66)) {
        if (s) r += "\"" + s + "\"+";
        r += gv + "." + b[n < 0x40 ? n - 0x30 : n - 0x57] + "+";
        s = "";
      } else if (n === 0x6c) {
        if (s) r += "\"" + s + "\"+";
        r += "(![]+\"\")[" + gv + "._$_]+";
        s = "";
      } else if (n === 0x6f) {
        if (s) r += "\"" + s + "\"+";
        r += gv + "._$+";
        s = "";
      } else if (n === 0x74) {
        if (s) r += "\"" + s + "\"+";
        r += gv + ".__+";
        s = "";
      } else if (n === 0x75) {
        if (s) r += "\"" + s + "\"+";
        r += gv + "._+";
        s = "";
      } else if (n < 128) {
        if (s) r += "\"" + s;
        else r += "\"";
        r += "\\\\\"+" + n.toString(8).replace(/[0-7]/g, (c) => gv + "." + b[parseInt(c)] + "+");
        s = "";
      } else {
        if (s) r += "\"" + s;
        else r += "\"";
        r += "\\\\\"+" + gv + "._+" + n.toString(16).replace(/[0-9a-f]/gi, (c) => gv + "." + b[parseInt(c, 16)] + "+");
        s = "";
      }
    }

    if (s) r += "\"" + s + "\"+";

    r = gv + "=~[];" +
      gv + "={___:++" + gv + ",$$$$:(![]+\"\")[" + gv + "],__$:++" + gv + ",$_$_:(![]+\"\")[" + gv + "],_$_:++" +
      gv + ",$_$$:({}+\"\")[" + gv + "],$$_$:(" + gv + "[" + gv + "]+\"\")[" + gv + "],_$$:++" + gv + ",$$$_:(!\"\"+\"\")[" +
      gv + "],$__:++" + gv + ",$_$:++" + gv + ",$$__:({}+\"\")[" + gv + "],$$_:++" + gv + ",$$$:++" + gv + ",$___:++" + gv + ",$__$:++" + gv + "};" +
      gv + ".$_=" +
      "(" + gv + ".$_=" + gv + "+\"\")[" + gv + ".$_$]+" +
      "(" + gv + "._$=" + gv + ".$_[" + gv + ".__$])+" +
      "(" + gv + ".$$=(" + gv + ".$+\"\")[" + gv + ".__$])+" +
      "((!" + gv + ")+\"\")[" + gv + "._$$]+" +
      "(" + gv + ".__=" + gv + ".$_[" + gv + ".$$_])+" +
      "(" + gv + ".$=(!\"\"+\"\")[" + gv + ".__$])+" +
      "(" + gv + "._=(!\"\"+\"\")[" + gv + "._$_])+" +
      gv + ".$_[" + gv + ".$_$]+" +
      gv + ".__+" +
      gv + "._$+" +
      gv + ".$;" +
      gv + ".$$=" +
      gv + ".$+" +
      "(!\"\"+\"\")[" + gv + "._$$]+" +
      gv + ".__+" +
      gv + "._+" +
      gv + ".$+" +
      gv + ".$$;" +
      gv + ".$=(" + gv + ".___)[" + gv + ".$_][" + gv + ".$_];" +
      gv + ".$(" + gv + ".$(" + gv + ".$$+\"\\\"\"+" + r + "\"\\\"\")())();";

    return r;
  }

  function jjdecode(encodedText: string): string {
    let t = encodedText.replace(/^\s+|\s+$/g, "");

    let startpos: number;
    let endpos: number;
    let gv: string;

    if (t.indexOf("\"\'\\\"+\'+\",") === 0) {
      startpos = t.indexOf('$$+"\\""+') + 8;
      endpos = t.indexOf('"\\"")())()');
      gv = t.substring(t.indexOf('"\'\\"+\'+",') + 9, t.indexOf("=~[]"));
    } else {
      gv = t.substr(0, t.indexOf("="));
      startpos = t.indexOf('"\\""+') + 5;
      endpos = t.indexOf('"\\"")())()');
    }

    if (startpos === endpos) {
      throw new Error("No JJEncode data found");
    }

    const data = t.substring(startpos, endpos);
    const b = ["___+", "__$+", "_$_+", "_$$+", "$__+", "$_$+", "$$_+", "$$$+", "$___+", "$__$+", "$_$_+", "$_$$+", "$$__+", "$$_$+", "$$$_+", "$$$$+"];

    const str_l = "(![]+\"\")[" + gv + "._$_]+";
    const str_o = gv + "._$+";
    const str_t = gv + ".__+";
    const str_u = gv + "._+";
    const str_hex = gv + ".";
    const str_s = '"';
    const gvsig = gv + ".";
    const str_quote = '\\\\\\"';
    const str_slash = '\\\\\\\\';
    const str_lower = "\\\\\"+";
    const str_upper = "\\\\\"+" + gv + "._+";
    const str_end = '"+';

    const result: string[] = [];
    let remainingData = data;

    while (remainingData !== "") {
      if (remainingData.indexOf(str_l) === 0) {
        remainingData = remainingData.substr(str_l.length);
        result.push("l");
        continue;
      } else if (remainingData.indexOf(str_o) === 0) {
        remainingData = remainingData.substr(str_o.length);
        result.push("o");
        continue;
      } else if (remainingData.indexOf(str_t) === 0) {
        remainingData = remainingData.substr(str_t.length);
        result.push("t");
        continue;
      } else if (remainingData.indexOf(str_u) === 0) {
        remainingData = remainingData.substr(str_u.length);
        result.push("u");
        continue;
      }

      if (remainingData.indexOf(str_hex) === 0) {
        remainingData = remainingData.substr(str_hex.length);

        for (let i = 0; i < b.length; i++) {
          if (remainingData.indexOf(b[i]) === 0) {
            remainingData = remainingData.substr(b[i].length);
            result.push(i.toString(16));
            break;
          }
        }
        continue;
      }

      if (remainingData.indexOf(str_s) === 0) {
        remainingData = remainingData.substr(str_s.length);

        while (true) {
          if (remainingData.indexOf(str_quote) === 0) {
            remainingData = remainingData.substr(str_quote.length);
            result.push('"');
            continue;
          } else if (remainingData.indexOf(str_slash) === 0) {
            remainingData = remainingData.substr(str_slash.length);
            result.push('\\');
            continue;
          } else if (remainingData.indexOf(str_end) === 0) {
            remainingData = remainingData.substr(str_end.length);
            break;
          }

          const n = remainingData.charCodeAt(0);
          if ((0x21 <= n && n <= 0x2f) || (0x3a <= n && n <= 0x40) || (0x5b <= n && n <= 0x60) || (0x7b <= n && n <= 0x7f)) {
            result.push(remainingData.charAt(0));
            remainingData = remainingData.substr(1);
          } else {
            break;
          }
        }
        continue;
      }

      break;
    }

    return result.join("");
  }

  return {
    slug: "jjencode-encode-decode",
    encode: (input, options) => {
      try {
        return jjencode(input);
      } catch (e: any) {
        throw new Error("JJEncode encoding failed: " + e.message);
      }
    },
    decode: (input, options) => {
      try {
        return jjdecode(input);
      } catch (e: any) {
        throw new Error("JJEncode decoding failed: " + e.message);
      }
    },
    examples: [
      { input: "Hello", encoded: "$=~[];$={___:++$,$$$$:(![]+\"\")[$]..." }
    ]
  };
};

/**
 * UUEncode 编码解码配置
 */
/**
 * WTF-8 编码解码配置
 * WTF-8 是 UTF-8 的宽松版本，允许未配对的代理项
 */
export const wtf8Config: EncoderConfigFactory = (t) => {
  return {
    slug: "wtf8-encode-decode",
    encode: (input, options) => {
      try {
        // WTF-8: 将字符串转换为 UTF-8 字节，然后转为十六进制
        const bytes = new TextEncoder().encode(input);
        return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join(' ');
      } catch (e: any) {
        throw new Error("WTF-8 encoding failed: " + e.message);
      }
    },
    decode: (input, options) => {
      try {
        // WTF-8: 将十六进制转回字节，然后解码
        const cleanInput = input.replace(/\s+/g, '');
        if (!/^[0-9a-fA-F]*$/.test(cleanInput)) {
          throw new Error("Invalid WTF-8 hex string");
        }
        const bytes = new Uint8Array(cleanInput.length / 2);
        for (let i = 0; i < cleanInput.length; i += 2) {
          bytes[i / 2] = parseInt(cleanInput.substr(i, 2), 16);
        }
        return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
      } catch (e: any) {
        throw new Error("WTF-8 decoding failed: " + e.message);
      }
    },
    examples: [
      { input: "Hello", encoded: "48 65 6c 6c 6f" },
      { input: "你好", encoded: "e4 bd a0 e5 a5 bd" }
    ]
  };
};

/**
 * Quoted-Printable 编码解码配置
 */
export const quotedPrintableConfig: EncoderConfigFactory = (t) => {
  return {
    slug: "quoted-printable-encode-decode",
    encode: (input, options) => {
      try {
        const bytes = new TextEncoder().encode(input);
        let result = '';
        let lineLength = 0;

        const appendToken = (token: string) => {
          if (lineLength + token.length > 76) {
            result += '=\r\n';
            lineLength = 0;
          }
          result += token;
          lineLength += token.length;
        };

        for (let i = 0; i < bytes.length; i++) {
          const byte = bytes[i];
          const char = String.fromCharCode(byte);
          const nextByte = i + 1 < bytes.length ? bytes[i + 1] : undefined;

          if (byte === 13) {
            if (nextByte === 10) {
              i += 1;
            }
            result += '\r\n';
            lineLength = 0;
            continue;
          }

          if (byte === 10) {
            result += '\r\n';
            lineLength = 0;
            continue;
          }

          if (byte === 9 || byte === 32) {
            const isLineEnd = nextByte === 10 || nextByte === 13 || nextByte === undefined;
            if (isLineEnd) {
              appendToken(byte === 9 ? '=09' : '=20');
            } else {
              appendToken(char);
            }
            continue;
          }

          if (byte >= 33 && byte <= 126 && char !== '=') {
            appendToken(char);
            continue;
          }

          appendToken('=' + byte.toString(16).toUpperCase().padStart(2, '0'));
        }

        return result;
      } catch (e: any) {
        throw new Error("Quoted-Printable encoding failed: " + e.message);
      }
    },
    decode: (input, options) => {
      try {
        let result = '';
        let i = 0;

        while (i < input.length) {
          if (input[i] === '=') {
            const next = input[i + 1];
            const nextNext = input[i + 2];

            if (next === '\r' && nextNext === '\n') {
              i += 3;
              continue;
            }

            if (next === '\n') {
              i += 2;
              continue;
            }

            if (i + 2 < input.length) {
              const hex = input.substr(i + 1, 2);
              if (/^[0-9A-Fa-f]{2}$/.test(hex)) {
                const byte = parseInt(hex, 16);
                result += String.fromCharCode(byte);
                i += 3;
                continue;
              }
            }
          }

          result += input[i];
          i += 1;
        }

        return result;
      } catch (e: any) {
        throw new Error("Quoted-Printable decoding failed: " + e.message);
      }
    },
    examples: [
      { input: "Hello World", encoded: "Hello World" },
      { input: "你好", encoded: "=E4=BD=A0=E5=A5=BD" }
    ]
  };
};

/**
 * Q 编码解码配置（RFC 2047 Q-Encoding）
 */
export const qEncoderConfig: EncoderConfigFactory = (t) => {
  return {
    slug: "q-encode-decode",
    encode: (input, options) => {
      try {
        let result = '';
        const bytes = new TextEncoder().encode(input);
        const allowedChars = new Set(
          "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&'*+-/=?^`{|}~".split('')
        );
        
        for (let i = 0; i < bytes.length; i++) {
          const byte = bytes[i];
          const char = String.fromCharCode(byte);
          
          // 使用 RFC 5322 atext 子集（排除 = ? _），保持与主流工具一致
          if (byte >= 33 && byte <= 126 && char !== '=' && char !== '?' && char !== '_' && allowedChars.has(char)) {
            result += char;
          } else if (byte === 32) {
            // 空格转为下划线
            result += '_';
          } else {
            // 其他字符转为 =XX 格式
            result += '=' + byte.toString(16).toUpperCase().padStart(2, '0');
          }
        }
        
        return result;
      } catch (e: any) {
        throw new Error("Q encoding failed: " + e.message);
      }
    },
    decode: (input, options) => {
      try {
        let result = '';
        let i = 0;
        
        while (i < input.length) {
          if (input[i] === '=') {
            const hex = input.substr(i + 1, 2);
            if (/^[0-9A-Fa-f]{2}$/.test(hex)) {
              const byte = parseInt(hex, 16);
              result += String.fromCharCode(byte);
              i += 3;
              continue;
            }
          } else if (input[i] === '_') {
            result += ' ';
            i++;
            continue;
          }
          result += input[i];
          i++;
        }
        
        return result;
      } catch (e: any) {
        throw new Error("Q decoding failed: " + e.message);
      }
    },
    examples: [
      { input: "Hello World", encoded: "Hello_World" },
      { input: "你好", encoded: "=E4=BD=A0=E5=A5=BD" }
    ]
  };
};

/**
 * Binary ↔ ASCII 转换器
 */
export const binaryAsciiConfig: EncoderConfigFactory = (t) => {
  return {
    slug: "binary-ascii-converter",
    encode: (input, options) => {
      try {
        // 字符串转二进制
        const bytes = new TextEncoder().encode(input);
        return Array.from(bytes).map(b => b.toString(2).padStart(8, '0')).join(' ');
      } catch (e: any) {
        throw new Error("Binary encoding failed: " + e.message);
      }
    },
    decode: (input, options) => {
      try {
        // 二进制转字符串
        const cleanInput = input.replace(/\s+/g, '');
        if (!/^[01]*$/.test(cleanInput)) {
          throw new Error("Invalid binary string");
        }
        
        const bytes = new Uint8Array(cleanInput.length / 8);
        for (let i = 0; i < cleanInput.length; i += 8) {
          bytes[i / 8] = parseInt(cleanInput.substr(i, 8), 2);
        }
        
        return new TextDecoder().decode(bytes);
      } catch (e: any) {
        throw new Error("Binary decoding failed: " + e.message);
      }
    },
    examples: [
      { input: "Hi", encoded: "01001000 01101001" },
      { input: "A", encoded: "01000001" }
    ]
  };
};

/**
 * 培根密码（Bacon's Cipher）编码解码配置
 */
export const baconsCipherConfig: EncoderConfigFactory = (t) => {
  const baconMap: Record<string, string> = {
    'A': 'AAAAA', 'B': 'AAAAB', 'C': 'AAABA', 'D': 'AAABB', 'E': 'AABAA',
    'F': 'AABAB', 'G': 'AABBA', 'H': 'AABBB', 'I': 'ABAAA', 'J': 'ABAAB',
    'K': 'ABABA', 'L': 'ABABB', 'M': 'ABBAA', 'N': 'ABBAB', 'O': 'ABBBA',
    'P': 'ABBBB', 'Q': 'BAAAA', 'R': 'BAAAB', 'S': 'BAABA', 'T': 'BAABB',
    'U': 'BABAA', 'V': 'BABAB', 'W': 'BABBA', 'X': 'BABBB', 'Y': 'BBAAA',
    'Z': 'BBAAB'
  };
  
  const reverseMap: Record<string, string> = Object.fromEntries(
    Object.entries(baconMap).map(([k, v]) => [v, k])
  );
  
  return {
    slug: "bacons-cipher",
    encode: (input, options) => {
      try {
        return input.toUpperCase().split('').map(c => {
          if (/[A-Z]/.test(c)) {
            return baconMap[c] || c;
          }
          return c;
        }).join(' ');
      } catch (e: any) {
        throw new Error("Bacon's cipher encoding failed: " + e.message);
      }
    },
    decode: (input, options) => {
      try {
        const groups = input.trim().split(/\s+/);
        return groups.map(g => {
          if (g.length === 5 && /^[AB]+$/.test(g)) {
            return reverseMap[g] || '?';
          }
          return '';
        }).join('');
      } catch (e: any) {
        throw new Error("Bacon's cipher decoding failed: " + e.message);
      }
    },
    examples: [
      { input: "HELLO", encoded: "AABBB AABAA ABBBA ABBBA AABAA" },
      { input: "HI", encoded: "AABBB ABAAA" }
    ]
  };
};

export const uuencodeConfig: EncoderConfigFactory = (t) => {
  // UUencode helper functions
  function encodeBytes(inBytes: Uint8Array, inIndex: number, outBytes: Uint8Array, outIndex: number) {
    const c1 = inBytes[inIndex] >>> 2;
    const c2 = ((inBytes[inIndex + 1] << 4) & 0x30) | ((inBytes[inIndex + 1] >>> 4) & 0xf);
    const c3 = ((inBytes[inIndex + 1] << 2) & 0x3c) | ((inBytes[inIndex + 2] >>> 6) & 0x3);
    const c4 = inBytes[inIndex + 2] & 0x3f;

    outBytes[outIndex] = (c1 & 0x3f) + 32;
    outBytes[outIndex + 1] = (c2 & 0x3f) + 32;
    outBytes[outIndex + 2] = (c3 & 0x3f) + 32;
    outBytes[outIndex + 3] = (c4 & 0x3f) + 32;
  }

  function decodeChars(inBytes: Uint8Array, inIndex: number, outBytes: Uint8Array, outIndex: number) {
    const c1 = inBytes[inIndex];
    const c2 = inBytes[inIndex + 1];
    const c3 = inBytes[inIndex + 2];
    const c4 = inBytes[inIndex + 3];

    const b1 = (((c1 - 32) & 0x3f) << 2) | (((c2 - 32) & 0x3f) >> 4);
    const b2 = (((c2 - 32) & 0x3f) << 4) | (((c3 - 32) & 0x3f) >> 2);
    const b3 = (((c3 - 32) & 0x3f) << 6) | ((c4 - 32) & 0x3f);

    outBytes[outIndex] = b1 & 0xff;
    outBytes[outIndex + 1] = b2 & 0xff;
    outBytes[outIndex + 2] = b3 & 0xff;
  }

  function uuencode(inString: string): string {
    let stop = false;
    let inIndex = 0;
    let outIndex = 0;
    let bytesRead = 0;

    const inBytes = new TextEncoder().encode(inString);
    const buffLen = inBytes.length;
    const outBytes = new Uint8Array(buffLen + Math.floor(buffLen / 3) + 1 + Math.floor(buffLen / 45) * 2 + 2 + 4);

    do {
      let n: number;
      const bytesLeft = buffLen - bytesRead;

      if (bytesLeft === 0) break;

      if (bytesLeft <= 45) {
        n = bytesLeft;
      } else {
        n = 45;
      }

      outBytes[outIndex++] = (n & 0x3f) + 32;

      for (let i = 0; i < n; i += 3) {
        if (buffLen - inIndex < 3) {
          const padding = new Uint8Array(3);
          let z = 0;

          while (inIndex + z < buffLen) {
            padding[z] = inBytes[inIndex + z];
            ++z;
          }

          encodeBytes(padding, 0, outBytes, outIndex);
        } else {
          encodeBytes(inBytes, inIndex, outBytes, outIndex);
        }

        inIndex += 3;
        outIndex += 4;
      }

      outBytes[outIndex++] = 10;
      bytesRead += n;

      if (n >= 45) continue;

      stop = true;
    } while (!stop);

    const result = new TextDecoder().decode(outBytes.slice(0, outIndex)) + "`\n";
    return result;
  }

  function uudecode(inString: string): string {
    let stop = false;
    let inIndex = 0;
    let outIndex = 0;
    let totalLen = 0;

    const inBytes = new TextEncoder().encode(inString);
    const buffLen = inBytes.length;
    const outBytes = new Uint8Array(buffLen);

    do {
      if (inIndex < buffLen) {
        const n = (inBytes[inIndex] - 32) & 0x3f;

        ++inIndex;

        if (n > 45) throw new Error("Invalid UUencoded data");

        if (n < 45) stop = true;

        totalLen += n;

        let remaining = n;
        while (remaining > 0) {
          decodeChars(inBytes, inIndex, outBytes, outIndex);
          outIndex += 3;
          inIndex += 4;
          remaining -= 3;
        }

        ++inIndex;
      } else {
        stop = true;
      }
    } while (!stop);

    return new TextDecoder().decode(outBytes.slice(0, totalLen));
  }

  return {
    slug: "uu-encode-decode",
    encode: (input, options) => {
      try {
        return uuencode(input);
      } catch (e: any) {
        throw new Error("UU encoding failed: " + e.message);
      }
    },
    decode: (input, options) => {
      try {
        let cleanInput = input.trim();
        const lines = cleanInput.split('\n');
        if (lines[0]?.startsWith('begin ')) {
          lines.shift();
        }
        if (lines[lines.length - 1]?.trim() === 'end') {
          lines.pop();
        }
        cleanInput = lines.join('\n');

        return uudecode(cleanInput);
      } catch (e: any) {
        throw new Error("UU decoding failed: " + e.message);
      }
    },
    examples: [
      { input: "Hello World", encoded: "+2&5L;&\\@5V]R;&0`\n`" }
    ]
  };
};

/**
 * 编码器配置注册表
 * 根据 slug 返回对应的配置工厂函数
 */
export const encoderConfigs: Record<string, EncoderConfigFactory> = {
  'base32-encode-decode': base32Config,
  'base58-encode-decode': base58Config,
  'base64-encode-decode': base64Config,
  'url-encode-decode': urlConfig,
  'html-encode-decode': htmlConfig,
  'unicode-encode-decode': unicodeConfig,
  'escape-encode-decode': escapeConfig,
  'ascii-encode-decode': asciiConfig,
  'utf8-encode-decode': utf8Config,
  'punycode-encode-decode': punycodeConfig,
  'url-hexadecimal-encode': urlHexadecimalConfig,
  'aaencode-encode-decode': aaencodeConfig,
  'jjencode-encode-decode': jjencodeConfig,
  'uu-encode-decode': uuencodeConfig,
  'wtf8-encode-decode': wtf8Config,
  'quoted-printable-encode-decode': quotedPrintableConfig,
  'q-encode-decode': qEncoderConfig,
  'binary-ascii-converter': binaryAsciiConfig,
  'bacons-cipher': baconsCipherConfig,
};

/**
 * 获取编码器配置
 * @param slug - 工具的 slug
 * @param t - 翻译函数
 * @returns 编码器配置，如果不存在则返回 null
 */
export function getEncoderConfig(slug: string, t: (key: string) => string): EncoderConfig | null {
  const configFactory = encoderConfigs[slug];
  return configFactory ? configFactory(t) : null;
}

/**
 * 检查 slug 是否是编码器工具
 */
export function isEncoderTool(slug: string): boolean {
  return slug in encoderConfigs;
}

/**
 * 编码器显示名称映射
 */
export const encoderLabels: Record<string, string> = {
  'base64-encode-decode': 'Base64',
  'base32-encode-decode': 'Base32',
  'base58-encode-decode': 'Base58',
  'url-encode-decode': 'URL',
  'html-encode-decode': 'HTML',
  'unicode-encode-decode': 'Unicode',
  'escape-encode-decode': 'Escape',
  'ascii-encode-decode': 'ASCII',
  'utf8-encode-decode': 'UTF-8 Hex',
  'punycode-encode-decode': 'Punycode',
  'url-hexadecimal-encode': 'URL Hex',
  'aaencode-encode-decode': 'AAEncode',
  'jjencode-encode-decode': 'JJEncode',
  'uu-encode-decode': 'UUEncode',
  'wtf8-encode-decode': 'WTF-8',
  'quoted-printable-encode-decode': 'Quoted-Printable',
  'q-encode-decode': 'Q-Encoding',
  'binary-ascii-converter': 'Binary ↔ ASCII',
  'bacons-cipher': "Bacon's Cipher",
};

/**
 * 获取所有支持的编码器列表（按使用频率排序）
 */
export function getSupportedEncoders() {
  return [
    { value: 'base64-encode-decode', label: encoderLabels['base64-encode-decode'], toolSlug: 'base64-encode-decode' },
    { value: 'url-encode-decode', label: encoderLabels['url-encode-decode'], toolSlug: 'url-encode-decode' },
    { value: 'utf8-encode-decode', label: encoderLabels['utf8-encode-decode'], toolSlug: 'utf8-encode-decode' },
    { value: 'base32-encode-decode', label: encoderLabels['base32-encode-decode'], toolSlug: 'base32-encode-decode' },
    { value: 'html-encode-decode', label: encoderLabels['html-encode-decode'], toolSlug: 'html-encode-decode' },
    { value: 'unicode-encode-decode', label: encoderLabels['unicode-encode-decode'], toolSlug: 'unicode-encode-decode' },
    { value: 'base58-encode-decode', label: encoderLabels['base58-encode-decode'], toolSlug: 'base58-encode-decode' },
    { value: 'ascii-encode-decode', label: encoderLabels['ascii-encode-decode'], toolSlug: 'ascii-encode-decode' },
    { value: 'url-hexadecimal-encode', label: encoderLabels['url-hexadecimal-encode'], toolSlug: 'url-hexadecimal-encode' },
    { value: 'escape-encode-decode', label: encoderLabels['escape-encode-decode'], toolSlug: 'escape-encode-decode' },
    { value: 'punycode-encode-decode', label: encoderLabels['punycode-encode-decode'], toolSlug: 'punycode-encode-decode' },
    { value: 'aaencode-encode-decode', label: encoderLabels['aaencode-encode-decode'], toolSlug: 'aaencode-encode-decode' },
    { value: 'jjencode-encode-decode', label: encoderLabels['jjencode-encode-decode'], toolSlug: 'jjencode-encode-decode' },
    { value: 'uu-encode-decode', label: encoderLabels['uu-encode-decode'], toolSlug: 'uu-encode-decode' },
    { value: 'wtf8-encode-decode', label: encoderLabels['wtf8-encode-decode'], toolSlug: 'wtf8-encode-decode' },
    { value: 'quoted-printable-encode-decode', label: encoderLabels['quoted-printable-encode-decode'], toolSlug: 'quoted-printable-encode-decode' },
    { value: 'q-encode-decode', label: encoderLabels['q-encode-decode'], toolSlug: 'q-encode-decode' },
    { value: 'bacons-cipher', label: encoderLabels['bacons-cipher'], toolSlug: 'bacons-cipher' },
  ];
}
