/* ===== YAHAN SE NAAM, LINKS AUR NEWS BADLEIN ===== */
window.SITE = {
  name: "DifferentEarn",                       // apni site ka naam
  tagline: "Crypto news, live prices and simple learning.",
  email: "",                               // khali = nazar nahi aayega
  links: { telegram: "", x: "", youtube: "" },   // khali links nazar nahi aate
  /* LIVE HEADLINES (free, bina key): RSS feed + rss2json.com ki free service. Sirf headline aur original link dikhta hai.
     Feed hatani ho to us line ko delete karein. Khali [] = section chhup jata hai. */
  feeds: [
    { name: "Cointelegraph", url: "https://cointelegraph.com/rss" },
    { name: "CoinDesk", url: "https://www.coindesk.com/arc/outboundfeeds/rss/" }
  ],
  /* NEWS / UPDATES: naya post = ek block copy-paste. Sab se nayi date upar khud aati hai. */
  news: [
    { date: "2026-11-29", tag: "Guide", title: "What is crypto and where did it come from?", body: "Crypto started with the Bitcoin paper in 2008 and the network launch in January 2009. Learn how a blockchain works and what the risks are.", link: "guide-what-is-crypto.html" },
    { date: "2026-11-29", tag: "Guide", title: "What is a crypto exchange?", body: "An exchange is where people buy, sell and trade crypto. Learn how a CEX works and how to keep your account safe.", link: "guide-exchanges.html" },
    { date: "2026-11-29", tag: "Guide", title: "What is a DEX?", body: "A DEX lets you trade from your own wallet using smart contracts. See how it differs from a CEX and what to watch out for.", link: "guide-dex.html" },
    { date: "2026-11-29", tag: "Guide", title: "What is a wallet and which one for which coin?", body: "Hot vs cold wallets, seed phrase safety and examples of wallets for Ethereum, Solana, Bitcoin and more.", link: "guide-wallets.html" },
    { date: "2026-11-29", tag: "Guide", title: "How to swap crypto step by step", body: "Connect a wallet, pick tokens, check fees and slippage, then confirm. Includes safety checks before you swap.", link: "guide-how-to-swap.html" },
    { date: "2026-11-28", tag: "Basics", title: "What is a stablecoin?", body: "A stablecoin is a crypto token designed to track the price of another asset, usually the US dollar. Traders use them to move money between exchanges without holding a volatile coin." },
    { date: "2026-11-27", tag: "Safety", title: "Never share your seed phrase", body: "Your seed phrase gives full control of your wallet. No real support team, exchange or app will ever ask for it. Store it offline and never type it into a website." },
    { date: "2026-11-26", tag: "Basics", title: "CEX vs DEX in simple words", body: "A centralized exchange (CEX) holds your coins for you. A decentralized exchange (DEX) lets you trade from your own wallet. Each has different risks and costs." }
  ]
};
