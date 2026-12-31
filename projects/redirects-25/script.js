// Search redirect v.2.15.28
// Search query + command
// Example: "text goo" or "text google", "text bin" or "text bing"

// conf
var com = "on"; // on, off redirection
var sTimeRedirect = 1000;
var sTimeRedirect = 500;
var sTimeRedirect = 0;
// conf

var geturl = location.href;
var url = new URL(geturl);
var q = url.searchParams.get("q");
var q2 = url.searchParams.get("q2");

var qr = url.searchParams.get("qr");
var rq = url.searchParams.get("rq");
if (rq != null){ qr = qr + rq; }
if (qr != null){
qr = qr.trim();
q = qr;
if (com == "on"&&String(location.href).indexOf("#!StopRedirect") == -1){
location.href = fuMHideFileNameExt(qr);
location.href = location.href + '#!StopRedirect';
}
} else {
qr = '';
}

/*var rUrlGet = url.searchParams.get("rUrl");
//fuMHideFileNameExt(); //rmme
rUrlGet = fuMHideFileNameExt(rUrlGet);*/

rUrlGet = String(location.href);
rUrlGet = (rUrlGet).split("rUrl=");
rUrlGet = rUrlGet[1];
rUrlGet = fuMHideFileNameExt(rUrlGet);
var rUrlGetPrint = '';

var random = '';
var urlList = [];

var sRedirectUrl = '';

var tmp = '';


let sUrlText = String(url);
const myArray = sUrlText.split("q=");
sUrlText = myArray[0];


if (q == ''&&q != 'null'){ q = ''; }
if (q2 == "l"){ q = q + " l"; }

if (q2 == "ai"){
if (conf["confDevice"] == 'mobile'){
//q = q + " q";
q = q + " ai";
} else {
q = q + " ai";
}
}

//if (q == ""){ q = "q"; }

if (rUrlGet == null&&q != 'null'&&q != null&&q != ''&&sUrlText.indexOf("cache") == -1){

q = q.trim();

if (q.slice(-2) == 'ls'||q.slice(-2) == 'rs'){
sTimeRedirect = 2000;
}

q = q.replaceAll('%23!StopRedirect', '');
q = q.replaceAll('#!StopRedirect', '');

// for the command at the end of the search query
let qTmpNoPlus = q.replaceAll('%23', '+', ' ');
var strArray = qTmpNoPlus.split(" ");
var qCom = strArray[strArray.length - 1] + "#";
var q3 = q + "#";

switch (qCom) {

case "l#": case "ll#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?btnI=1&q=" + q,
//url = "https://duckduckgo.com/?q=! " + q,
];
if (q == ""){
urlList = [
"https://www.google.com/search?btnI=1",
//"https://duckduckgo.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "lll#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
url = "https://duckduckgo.com/?q=! " + q,
];
if (q == ""){
urlList = [
"https://duckduckgo.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "tre#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://trends.google.com/trends/explore?q=" + q,
//"https://trends.google.com/trends/explore?date=all&q=" + q,
];
if (q == ""){
urlList = [
"https://trends.google.com/trending?hours=24",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "tree#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://trends.google.com/trends/explore?date=now%207-d&q=" + q,
];
if (q == ""){
urlList = [
//"https://trends.google.com/trending?hours=24",
"https://trends.google.com/trending?geo=US&hl=en-US&hours=24&category=18",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "tts#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q.trim());
urlList = [
"/projects/text-to-speech-64/?q=" + q,
];
if (q == ""){
urlList = [
"/projects/text-to-speech-64/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "r#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q.trim());
urlList = [
"/site-search/?q=" + q + " r",
];
if (q == ""){
urlList = [
"/projects/random-website-69/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "rr#":
case "rs#":
case "ran#":
case "rnd#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"/site-search/?q=" + q + " r",
];
if (q == ""){
urlList = [
"https://wikipedia.org/wiki/Special:Random",
"https://www.dreamwidth.org/random",
"https://neocities.org/browse?sort_by=random&tag=",
"https://explore.marginalia.nu/view",
//"https://search.marginalia.nu/explore/random",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "1#":
case "/#":
case "//#":
case "loc#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://localhost/?q=" + q,
];
if (q == ""){
urlList = [
"https://localhost/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "wor#":
case "wp#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://wordpress.com/read/search?q=" + q,
];
if (q == ""){
urlList = [
"https://wordpress.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "worr#":
case "wpp#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://wordpress.com/reader/search?q=" + q + "&sort=date",
];
if (q == ""){
urlList = [
"https://wordpress.com/read",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "substack#":
case "sub#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://substack.com/search/"+ q +"?searching=note",
];
if (q == ""){
urlList = [
"https://substack.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "medium#":
case "med#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://medium.com/search?q=" + q,
];
if (q == ""){
urlList = [
"https://medium.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "neo#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://neocities.org/browse/search?q=" + q,
//"https://neocities.org/browse?sort_by=special_sauce&tag=" + q,
];
if (q == ""){
urlList = [
//"https://neocities.org/browse/search",
"https://neocities.org/browse",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "tumblr#":
case "tum#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.tumblr.com/search/" + q,
];
if (q == ""){
urlList = [
"https://www.tumblr.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "tumm#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.tumblr.com/search/" + q + "/recent/text",
];
if (q == ""){
urlList = [
"https://www.tumblr.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "bluesky#":
case "bsky#":
case "bs#":
case "blu#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://bsky.app/search?q=" + q,
];
if (q == ""){
urlList = [
"https://bsky.app/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "eurosky#":
case "sky#":
case "eur#":
case "mu#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://mu.social/search?q=" + q,
];
if (q == ""){
urlList = [
"https://mu.social/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "threads#":
case "th#":
case "thr#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.threads.net/search/?q=" + q,
];
if (q == ""){
urlList = [
"https://www.threads.net/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "thh#":
case "thrr#":
case "thl#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.threads.com/search?q=" + q + "&serp_type=default&filter=recent",
];
if (q == ""){
urlList = [
"https://www.threads.net/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "x#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://x.com/search?q=" + q,
];
if (q == ""){
urlList = [
"https://x.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "xx#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://x.com/search?q=" + q + "&f=live",
];
if (q == ""){
urlList = [
"https://x.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "mas#":
case "mastodon#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://mastodon.social/search?q=" + q + "&type=statuses",
];
if (q == ""){
urlList = [
"https://mastodon.social/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "instagram#":
case "ins#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.instagram.com/explore/search/keyword/?q=" + q,
];
if (q == ""){
urlList = [
"https://www.instagram.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "pixelfed#":
case "pix#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://pixelfed.social/i/web/hashtag/" + q,
];
if (q == ""){
urlList = [
"https://pixelfed.social/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "pinterest#":
case "pin#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.pinterest.com/search/pins/?q=" + q,
];
if (q == ""){
urlList = [
"https://www.pinterest.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "nostr#":
case "nos#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
//"https://primal.net/search/" + q,
"https://nostter.app/search?q=" + q + "&proxy=on",
];
if (q == ""){
urlList = [
//"https://primal.net/",
"https://nostter.app/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "friendica#":
case "fri#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://friendica.visionroot.org/search?q=" + q,
];
if (q == ""){
urlList = [
"https://friendica.visionroot.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "pleroma#":
case "ple#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://devs.live/search?query=" + q,
];
if (q == ""){
urlList = [
"https://devs.live/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "reddit#":
case "red#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.reddit.com/search/?q=" + q,
];
if (q == ""){
urlList = [
"https://www.reddit.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "redd#":
case "redl#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.reddit.com/search/?q=" + q + "&type=comment&sort=new",
];
if (q == ""){
urlList = [
"https://www.reddit.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "odd#":
case "rab#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.oddsrabbit.com/t/" + q + "/",
];
if (q == ""){
urlList = [
"https://www.oddsrabbit.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "s#":
case "soc#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://nostter.app/search?q=" + q + "&proxy=on",
"https://bsky.app/search?q=" + q,
"https://www.oddsrabbit.com/t/" + q + "/",
"https://www.reddit.com/search/?q=" + q,
"https://www.tumblr.com/search/" + q,
"https://wordpress.com/discover/search?q=" + q,
"https://www.threads.net/search/?q=" + q,
"https://x.com/search?q=" + q,
"https://substack.com/search/" + q,
];
if (q == ""){
urlList = [
"https://nostter.app/",
"https://bsky.app/",
"https://www.oddsrabbit.com/",
"https://www.reddit.com/",
"https://www.tumblr.com/",
"https://wordpress.com/discover/",
"https://www.threads.net/",
"https://x.com/",
"https://substack.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "ht#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://bsky.app/hashtag/" + q,
];
if (q == ""){
urlList = [
"https://bsky.app/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "cc#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://search.creativecommons.org/search?q=" + q + "&license=cc0,pdm",
"https://www.google.com/search?q=" + q + "&tbm=isch&tbs=il:cl",
"https://www.bing.com/images/search?q=" + q + "&qft=+filterui:license-L1&form=somesite",
];
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = random;
break;


case "i#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + "&newwindow=1&source=lnms&tbm=isch",
"https://www.bing.com/images/search?q=" + q + "&form=somesite",
];
if (q == ""){
urlList = [
"https://images.google.com/",
"https://www.bing.com/images/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = random;
break;


case "t#":
case "tr#":
case "tra#":
case "d#":
q = q3.replace(qCom, '');
q = q.trim();
var deepLq = q.replaceAll(/\//g, "-");
//deepLq = encodeURIComponent(deepLq);
//deepLq = deepLq.replaceAll(/%20/g,'+');
q = encodeURIComponent(q);
urlList = [
"https://translate.google.com/?sl=auto&tl=auto&text=" + q + "&op=translate",
//"https://www.deepl.com/translator#auto/auto/" + q,
"https://www.bing.com/translator/?text=" + q + "&from=auto&to=auto",
];
if (q == ""){
urlList = [
"https://translate.google.com/",
//"https://www.deepl.com/translator",
"https://www.bing.com/translator/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = random;
break;


case "tt#":
q = q3.replace(qCom, '');
q = q.trim();
var deepLq = q.replaceAll(/\//g, "-"); // fixed
//deepLq = encodeURIComponent(deepLq);
//deepLq = deepLq.replaceAll(/%20/g,'+');
q = encodeURIComponent(q);
urlList = [
"https://translate.google.com/?sl=auto&tl=en&text=" + q + "&op=translate",
//"https://www.deepl.com/translator#auto/en/" + q,
"https://www.bing.com/translator/?text=" + q + "&from=auto&to=en",
];
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = random;
break;


case "tg#":
case "tgg#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://translate.google.com/?sl=auto&tl=auto&text=" + q + "&op=translate",
];
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "tb#":
case "ttb#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.bing.com/translator/?text=" + q + "&from=auto&to=auto",
];
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "news#":
case "n#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + "&tbm=nws",
"https://www.bing.com/news/search?q=" + q + "&form=somesite",
"https://www.mojeek.com/search?q=" + q + "&fmt=news",
"https://www.techmeme.com/search/query?q=" + q,
];
if (q == ""){
urlList = [
"https://news.google.com/",
"https://www.bing.com/news",
"https://www.mojeek.com/news",
"https://www.techmeme.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "nn#":
case "n2#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + "&tbm=nws",
"https://www.bing.com/news/search?q=" + q + "&form=somesite",
];
if (q == ""){
urlList = [
"https://www.reddit.com/r/worldnews/",
"https://flipboard.com/topic/world",
"https://en.wikinews.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "mem#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.techmeme.com/search/query?q=" + q,
];
if (q == ""){
urlList = [
"https://www.techmeme.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "dev#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://dev.to/search?q=" + q,
"https://hashnode.com/search?q=" + q,
];
if (q == ""){
urlList = [
"https://dev.to/",
"https://hashnode.com/community",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "tunein#":
case "tun#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://tunein.com/search/?query=" + q,
];
if (q == ""){
urlList = [
"https://tunein.com/radio/regions/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "git#":
q = q3.replace(qCom, '');
q = q.trim();
q = q.replaceAll(' ', '-');
q = encodeURIComponent(q);
urlList = [
"https://github.com/topics/" + q + "?s=updated",
];
if (q == ""){
urlList = [
"https://github.com/explore",
//"https://gitlab.com/explore",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "gitt#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://github.com/search?q=" + q + "&type=commits&s=committer-date",
];
if (q == ""){
urlList = [
"https://github.com/explore",
//"https://gitlab.com/explore",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "com#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://github.com/search?q=" + q + "&type=repositories&s=updated",
];
if (q == ""){
urlList = [
"https://github.com/explore",
//"https://gitlab.com/explore",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "cod#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://github.com/search?q=" + q + "type=code",
];
if (q == ""){
urlList = [
"https://github.com/explore",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "tre#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://trends.google.com/trends/explore?q=" + q,
];
if (q == ""){
urlList = [
"https://trends.google.com/trends/explore?date=now%207-d",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "tree#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
//"https://trends.google.com/trends/explore?q=" + q,
"https://trends.google.com/trends/explore?date=now%207-d&q=" + q,
];
if (q == ""){
urlList = [
"https://trends.google.com/trending?geo=US&hl=en-US",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "fin#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"/?q=" + q + " stock",
];
if (q == ""){
urlList = [
"https://www.google.com/finance/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "wikipedia#":
case "wik#":
case "wi#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://wikipedia.org/w/?search=" + q,
];
if (q == ""){
urlList = [
"https://www.wikipedia.org/",
//"https://en.wikipedia.org/wiki/Special:Random",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "wikimedia#":
case "wim#":
case "wm#":
case "mw#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://commons.wikimedia.org/w/index.php?search=" + q + "&title=Special%3AMediaSearch&type=image",
];
if (q == ""){
urlList = [
"https://commons.wikimedia.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "openverse#":
case "opv#":
case "ov#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://openverse.org/search?q=" + q,
];
if (q == ""){
urlList = [
"https://openverse.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "alt#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://alternativeto.net/browse/search/?q=" + q,
];
if (q == ""){
urlList = [
"https://alternativeto.net/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "mov#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.themoviedb.org/search?query=" + q,
];
if (q == ""){
urlList = [
"https://www.themoviedb.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "u#":
q = q3.replace(qCom, '');
q = q.trim();
//q = encodeURIComponent(q);
q = encodeURI(q);
//q = q.replaceAll('%2F', '/');
urlList = [
"https://" + q,
];
if (q == ""){
urlList = [
"https://en.wikipedia.org/wiki/List_of_Internet_top-level_domains",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "y#":
case ".#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.youtube.com/results?search_query=" + q,
];
if (q == ""){
urlList = [
"https://www.youtube.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "yy#":
case "..#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.youtube.com/results?search_query=" + q + "&sp=EgQQARgC",
];
if (q == ""){
urlList = [
"https://www.youtube.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "yd#":
case "yl#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.youtube.com/results?search_query="+ q +"&sp=EgYIAhABGAI%253D",
];
if (q == ""){
urlList = [
"https://www.youtube.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "yw#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.youtube.com/results?search_query=" + q + "&sp=EgYIAxABGAI%253D",
];
if (q == ""){
urlList = [
"https://www.youtube.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "ym#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.youtube.com/results?search_query=" + q + "&sp=EgYIBBABGAI%253D",
];
if (q == ""){
urlList = [
"https://www.youtube.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "ch#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.youtube.com/results?search_query=" + q + "&sp=EgIQAg%253D%253D",
];
if (q == ""){
urlList = [
"https://www.youtube.com/feed/trending",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "ypl#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.youtube.com/results?search_query=" + q + "&sp=CAASAhAD",
];
if (q == ""){
urlList = [
"https://www.youtube.com/feed/trending",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "yht#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.youtube.com/hashtag/" + q,
];
if (q == ""){
urlList = [
"https://www.youtube.com/feed/trending",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "v#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + "&newwindow=1&tbm=vid",
"https://www.bing.com/videos/search?q=" + q + "&form=somesite",
];
if (q == ""){
urlList = [
"https://www.google.com/videohp",
"https://www.bing.com/videos/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "vv#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + "&newwindow=1&tbm=vid&tbs=dur:l",
"https://www.bing.com/videos/search?q=" + q + "&qft=+filterui:duration-long&form=somesite",
];
if (q == ""){
urlList = [
"https://www.google.com/videohp",
"https://www.bing.com/videos/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "vl#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + "&newwindow=1&tbm=vid&tbs=qdr:d",
"https://www.bing.com/videos/search?q=" + q + "&qft=+filterui:videoage-lt1440&form=somesite",
];
if (q == ""){
urlList = [
"https://www.google.com/videohp",
"https://www.bing.com/videos/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "vo#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
//"https://vimeo.com/search?q=" + q,
//"https://www.dailymotion.com/search/" + q + "/videos",
"https://sepiasearch.org/search?search=" + q + "&resultType=videos",
];
if (q == ""){
urlList = [
//"https://vimeo.com/",
//"https://www.dailymotion.com/",
"https://joinpeertube.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "voo#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
//"https://vimeo.com/search?q=" + q + "&sort=duration_desc",
//"https://www.dailymotion.com/search/" + q + "/videos",
"https://sepiasearch.org/search?search=" + q + "&resultType=videos&durationRange=long",
];
if (q == ""){
urlList = [
//"https://vimeo.com/",
//"https://www.dailymotion.com/",
"https://joinpeertube.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "vim#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://vimeo.com/search?q=" + q,
];
if (q == ""){
urlList = [
"https://vimeo.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;

case "vimm#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://vimeo.com/search?type=clip&q=" + q + "&sort=duration_desc",
];
if (q == ""){
urlList = [
"https://vimeo.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;

case "peertube#":
case "peer#":
case "pee#":
case "sep#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://sepiasearch.org/search?search=" + q + "&resultType=videos",
];
if (q == ""){
urlList = [
"https://sepiasearch.org/",
//"https://joinpeertube.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "peee#":
case "sepp#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://sepiasearch.org/search?search=" + q + "&resultType=videos&durationRange=long",
];
if (q == ""){
urlList = [
"https://sepiasearch.org/",
//"https://joinpeertube.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "peel#":
case "sepl#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://sepiasearch.org/search?search=" + q + "&resultType=videos&sort=-createdAt&durationRange=long",
];
if (q == ""){
urlList = [
"https://sepiasearch.org/",
//"https://joinpeertube.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;

case "live#":
case "liv#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.youtube.com/results?search_query=" + q + "&sp=EgJAAQ%253D%253D",
];
if (q == ""){
urlList = [
"https://www.youtube.com/channel/UC4R8DWoMoI7CAwX8_LjQHig/livetab",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "twitch#":
case "tv#":
case "twi#":
q = q3.replace(qCom, '');
q = q.trim();
//q = encodeURIComponent(q);
q = encodeURI(q);
//q = q.replaceAll('%2F', '/');
urlList = [
"https://www.twitch.tv/directory/all/tags/" + q + "?sort=VIEWER_COUNT",
];
if (q == ""){
urlList = [
"https://www.twitch.tv/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "tvv#":
case "tv2#":
case "kick#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://kick.com/search/livestreams?query=" + q,
];
if (q == ""){
urlList = [
"https://kick.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "blo#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + " site:blogspot.com OR site:dreamwidth.org",
"https://www.bing.com/search?q=" + q + " site:blogspot.com OR site:dreamwidth.org&form=somesite",
"https://medium.com/search?q=" + q,
];
if (q == ""){
urlList = [
"https://blogspot.com/",
"https://dreamwidth.org/",
"https://medium.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "blo#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + " site:blogspot.com OR site:dreamwidth.org&tbs=qdr:m",
"https://www.bing.com/search?q=" + q + " site:blogspot.com OR site:dreamwidth.org&filters=ex1%3a%22ez3%22",
];
if (q == ""){
urlList = [
"https://blogspot.com/",
"https://dreamwidth.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "aud#":
case "pod#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.listennotes.com/search/?q=" + q + "&sort_by_date=1&scope=episode&offset=0&language=Any%20language&len_min=15&len_max=0",
];
if (q == ""){
urlList = [
"https://www.listennotes.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "sc#":
case "sou#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://soundcloud.com/search/sounds?q=" + q,
];
if (q == ""){
urlList = [
"https://soundcloud.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "souu#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://soundcloud.com/search/sounds?q=" + q + "&filter.created_at=last_day",
];
if (q == ""){
urlList = [
"https://soundcloud.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "deezer#":
case "dee#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.deezer.com/search/" + q,
];
if (q == ""){
urlList = [
"https://www.deezer.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "marginalia#":
case "mar#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://marginalia-search.com/search?query=" + q,
];
if (q == ""){
urlList = [
"https://marginalia-search.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "marr#":
case "marl#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://marginalia-search.com/search?query=" + q + "&recent=recent&newfilter=true",
];
if (q == ""){
urlList = [
"https://marginalia-search.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "seznam#":
case "sez#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://search.seznam.cz/?q=" + q,
];
if (q == ""){
urlList = [
"https://search.seznam.cz/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "mwm#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://mwmbl.org/?q=" + q,
];
if (q == ""){
urlList = [
"https://mwmbl.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "startpage#":
case "sp#":
case "spp#":
case "staa#":
case "spd#":
case "stad#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.startpage.com/sp/search?query=" + q + "&cat=web&with_date=d",
];
if (q == ""){
urlList = [
"https://www.startpage.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "we#":
case "wet#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.accuweather.com/search-locations?query=" + q,
];
if (q == ""){
urlList = [
"?q=weather",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "google#":
case "g#":
case "goo#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q,
];
if (q == ""){
urlList = [
"https://www.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "web#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + "&udm=web",
];
if (q == ""){
urlList = [
"https://www.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "gh#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + "&tbs=qdr:h",
];
if (q == ""){
urlList = [
"https://www.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "gg#":
case "gooo#":
case "gd#":
case "gl#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q="+ q + "&tbs=qdr:d",
];
if (q == ""){
urlList = [
"https://www.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "gw#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q="+ q + "&tbs=qdr:w",
];
if (q == ""){
urlList = [
"https://www.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "gm#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q="+ q + "&tbs=qdr:m",
];
if (q == ""){
urlList = [
"https://www.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "ps#":
case "pse#":
case "cs#":
case "cse#":
case "gps#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"/projects/google-programmable-search-49/index.html?q=" + q
];
if (q == ""){
urlList = [
"/projects/google-programmable-search-49/index.html",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "scholar#":
case "sch#":
case "edu#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://scholar.google.com/scholar?q=" + q
];
if (q == ""){
urlList = [
"https://scholar.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "scholarr#":
case "scholarl#":
case "schh#":
case "schl#":
case "eduu#":
case "edul#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://scholar.google.com/scholar?q=" + q + "&scisbd=1"
];
if (q == ""){
urlList = [
"https://scholar.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;

case "b#":
case "bing#":
case "bin#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.bing.com/search?q=" + q + "&form=somesite",
];
if (q == ""){
urlList = [
"https://www.bing.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "bd#":
case "bl#":
case "binn#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.bing.com/search?q=" + q + "&filters=ex1%3a%22ez1%22&form=somesite",
];
if (q == ""){
urlList = [
"https://www.bing.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "bw#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.bing.com/search?q=" + q + "&filters=ex1%3a%22ez2%22&form=somesite",
];
if (q == ""){
urlList = [
"https://www.bing.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "bm#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.bing.com/search?q=" + q + "&filters=ex1%3a%22ez3%22&form=somesite",
];
if (q == ""){
urlList = [
"https://www.bing.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "mojeek#":
case "moj#":
case "mo#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.mojeek.com/search?q=" + q,
];
if (q == ""){
urlList = [
"https://www.mojeek.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "duckduckgo#":
case "ddg#":
case "duc#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://duckduckgo.com/?q=" + q,
];
if (q == ""){
urlList = [
"https://duckduckgo.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "perplexity#":
case "per#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.perplexity.ai/search/?q=" + q,
];
if (q == ""){
urlList = [
"https://www.perplexity.ai/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "ecosia#":
case "eco#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.ecosia.org/search?q=" + q,
];
if (q == ""){
urlList = [
"https://www.ecosia.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "qwant#":
case "qwa#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.qwant.com/?q=" + q,
];
if (q == ""){
urlList = [
"https://www.qwant.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "yahoo#":
case "yah#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://search.yahoo.com/search/?p=" + q,
];
if (q == ""){
urlList = [
"https://search.yahoo.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "startpage#":
case "sta":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.startpage.com/sp/search?q=" + q,
];
if (q == ""){
urlList = [
"https://www.startpage.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "searxng#":
case "sea#":
case "sx#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://searx.tiekoetter.com/search?q=" + q,
];
if (q == ""){
urlList = [
"https://searx.space/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "qq#":
case "qd#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.bing.com/search?q=" + q + "&filters=ex1%3a%22ez1%22&form=somesite",
"https://www.google.com/search?q=" + q + "&tbs=qdr:d",
];
if (q == ""){
urlList = [
"https://www.bing.com/",
"https://www.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "qw#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.bing.com/search?q=" + q + "&filters=ex1%3a%22ez2%22&form=somesite",
"https://www.google.com/search?q=" + q + "&tbs=qdr:w",
];
if (q == ""){
urlList = [
"https://www.bing.com/",
"https://www.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "qm#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.bing.com/search?q=" + q + "&filters=ex1%3a%22ez3%22&form=somesite",
"https://www.google.com/search?q="+ q + "&tbs=qdr:m",
];
if (q == ""){
urlList = [
"https://www.bing.com/",
"https://www.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "qn#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + "&tbs=qdr:d",
"https://www.bing.com/search?q=" + q + "&filters=ex1%3a%22ez1%22&form=somesite",
"https://marginalia-search.com/search?query=" + q + "&recent=recent",
"https://www.tumblr.com/search/" + q + "/recent/?postTypes=text%2Clink%2Cquote%2Cpoll%2Cchat",
];
if (q == ""){
urlList = [
"https://www.google.com/",
"https://www.bing.com/",
"https://marginalia-search.com/",
"https://www.tumblr.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "ai#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + "&udm=50",
"https://www.bing.com/copilotsearch?q=" + q + "&FORM=somesite",
"https://www.perplexity.ai/search/?q=" + q,

//"https://chatgpt.com/?q=" + q + "&temporary-chat=true",
//"https://chat.mistral.ai/chat/?q=" + q,
];
if (q == ""){
urlList = [
"https://www.google.com/search?udm=50",
"https://www.bing.com/copilotsearch",
"https://www.perplexity.ai/",

//"https://chatgpt.com/?temporary-chat=true",
//"https://chat.mistral.ai/,
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "aii#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"./?q=" + q + " ai",
];
if (q == ""){
urlList = [
"https://gemini.google.com/app",
"https://copilot.microsoft.com/",
"https://chatgpt.com/?temporary-chat=true",
"https://grok.com/",

"https://chat.mistral.ai/incognito",
"https://lumo.proton.me/"
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "gai#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q + "&udm=50",
];
if (q == ""){
urlList = [
"https://www.google.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "bai#":
case "cop#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.bing.com/copilotsearch?q=" + q + "&FORM=somesite",
];
if (q == ""){
urlList = [
"https://www.bing.com/copilotsearch",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "chatgpt#":
case "gpt#":
case "oai#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://chatgpt.com/?q=" + q + "&temporary-chat=true",
];
if (q == ""){
urlList = [
"https://chatgpt.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "perplexity#":
case "per#":
case "pai#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.perplexity.ai/search/?q=" + q,
];
if (q == ""){
urlList = [
"https://www.perplexity.ai/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "mistral#":
case "mis#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://chat.mistral.ai/chat/?q=" + q,
];
if (q == ""){
urlList = [
"https://chat.mistral.ai/incognito",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "nns#":
case "ns#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.perplexity.ai/search/?q=" + q,
"https://www.phind.com/search?q=" + q,
];
if (q == ""){
urlList = [
"https://www.perplexity.ai/",
"https://www.phind.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "o#":
case "so#":
case "oth#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://marginalia-search.com/search?query=" + q,
"https://search.seznam.cz/?q=" + q,
"https://www.ecosia.org/search?q=" + q,
"https://duckduckgo.com/?q=" + q,
//"https://mwmbl.org/?q=" + q,
"https://www.mojeek.com/search?q=" + q,
];
if (q == ""){
urlList = [
"https://marginalia-search.com/",
"https://search.seznam.cz/",
"https://www.ecosia.org/",
"https://duckduckgo.com/",
//"https://mwmbl.org/",
"https://www.mojeek.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "ol#":
case "od#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://marginalia-search.com/search?query=" + q + "&recent=recent&newfilter=true",
//"https://mwmbl.org/?q=" + q,
];
if (q == ""){
urlList = [
"https://marginalia-search.com/",
//"https://mwmbl.org/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "test#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"#https://www.example.com/?q=" + q,
];
if (q == ""){
urlList = [
"#https://www.example.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "w#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q="+ q + "&udm=14",
//"https://www.bing.com/search?q="+ q + "&form=somesite"
//"?q=" + q + " o",
];
if (q == ""){
urlList = [
"https://www.google.com/",
//"https://www.bing.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "all#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q,
"https://www.bing.com/search?q=" + q + "&form=somesite",
];
if (q == ""){
urlList = [
"https://www.google.com/",
"https://www.bing.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "ql#":
case "qs#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"/site-search/?q=" + q,
];
if (q == ""){
urlList = [
"/site-search/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "def#":
case "mea#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"/?q=" + q + " meaning",
];
if (q == ""){
urlList = [
"/?q=",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


case "q#":
case "qr#":
case "rse#":
q = q3.replace(qCom, '');
q = q.trim();
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q,
"https://www.bing.com/search?q=" + q + "&form=somesite",
//"?q=" + q + " o",
];
if (q == ""){
urlList = [
"https://www.google.com/",
"https://www.bing.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = url;
break;


default:
q = encodeURIComponent(q);
urlList = [
"https://www.google.com/search?q=" + q,
"https://www.bing.com/search?q=" + q + "&form=somesite",
//"?q=" + q + " o",
];
if (q == ""){
urlList = [
"https://www.google.com/",
"https://www.bing.com/",
];
}
random = urlList[fuMRandom(0, urlList.length - 1)];
url = random;
sRedirectUrl = random;
}


if (sRedirectUrl != ''&&sRedirectUrl != undefined&&sRedirectUrl != null){
rUrlGet = fuMHideFileNameExt(sRedirectUrl);
if (com == "on"){
//location.href = "/projects/redirects-25/?rUrl="+sRedirectUrl;
//location.href.replace(/projects/redirects-25/?rUrl="+sRedirectUrl,);
}
}

}







// print
function runRedirect(rUrlGet){

var print = '';

if (rUrlGet != null&&rUrlGet != 'null'&&rUrlGet != ''&&rUrlGet != undefined){
if (rUrlGet[0] == "."){ rUrlGet = (rUrlGet).slice(1); }

// filter
let allowUrlList = [
"archive.org",
"blogspot.com",
"codepen.io",
"dailymotion.com",
"deezer.com",
"facebook.com",
"giphy.com",
"imgur.com",
"instagram.com",
"pinterest.com",
"reddit.com",
"soundcloud.com",
"spotify.com",
"tunein.com",
"youtube.com",
];

let allowUrlListStatus = "not found";

allowUrlList.forEach((val) => {
if (rUrlGet.indexOf(val) != -1){ allowUrlListStatus = "found"; }
});


// main redirect
var sTimeRedirectStatus = `<span class="small">Redirection (${com}): `+ sTimeRedirect / 1000 + ` sec.</span>`;

//window.location
if (com == "on"&&(String(location.href)).indexOf("#!StopRedirect") == -1){

let rUrlGetClean = rUrlGet.replaceAll('%23!StopRedirect', '');
rUrlGetClean = rUrlGetClean.replaceAll('#!StopRedirect', '');

if (rUrlGet == ''&&rUrlGetClean[0] == 'h'&&allowUrlListStatus == 'not found'){
// disabled if http
sTimeRedirectStatus = `<span class="small">Redirection (${com}): force off</span>`;
} else {

setTimeout(function(){
location.href = rUrlGetClean;
location.href = location.href + '#!StopRedirect'; 
}, sTimeRedirect); 

}

} else {
sTimeRedirectStatus = `<span class="small">Redirection (${com}): re-redirection forse stopped</span>`;
}
// main redirect


//if ((rUrlGet).search("#!StopRedirect") != -1){

/*rUrlGetPrint = decodeURIComponent(rUrlGet);
rUrlGetPrint = fuMClearText(rUrlGetPrint);*/

//rUrlGetPrint = fuMClearText(decodeURIComponent(rUrlGet).replaceAll('#!StopRedirect', ''));
//rUrlGet = decodeURIComponent(rUrlGet);
rUrlGet = rUrlGet.replaceAll('#!StopRedirect', '');
rUrlGet = rUrlGet.replaceAll('%23!StopRedirect', '');

print = `

<div class="tCenter bg border borderRadius2">
<div class="margin padding3 bgList op">${sTimeRedirectStatus}</div>
<div class="margin padding3 bgList border brand borderRadius2"><a class="inlineBlock padding brand break2" href="${rUrlGet}"><span id="printTextUrl" class="break2"></span></a></div>
</div>

`;

if (document.getElementById("result") != null){
document.getElementById("result").innerHTML = print;
}
if (document.getElementById("printTextUrl") != null){
document.getElementById("printTextUrl").textContent = decodeURIComponent(rUrlGet);
}

}


var a = [
"goo", "bin", "n", "red, v, l"
];

var b = '';
a.forEach((item, index) => { 
b  += item+ ', ';
 });

/*if (document.getElementById('printComList') != null){
document.getElementById('printComList').innerHTML = `


<details>
<summary class="op" style="text-align: right; color: var(--c); cursor: pointer; font-size: small;"> ?</summary>

<div class="bg padding2 border2 light op pre small">Redirects commands list: b

Example redirects (random): "Google n" - news about Google.

goo - Google, bin - Bing, n - news, i - images, v - videos, l - I'm feeling lucky (first search result).
</div>

</details>

`;
}*/


if (document.getElementById('input') != null&&q != null&&q != 'null'){
document.getElementById('input').value = q;
}

}


runRedirect(rUrlGet);

// hide top header if mobile
if (conf["confDevice"] == 'mobile'){
var getclick2 = document.getElementById('form');
if (getclick2 != null&&document.getElementById('topHeader') != null){
document.addEventListener('click', function(event) {
if (getclick2.contains(event.target)) {
	
document.getElementById( 'topHeader' ).style.display = 'none';
if (document.getElementById('topNav') != null){
document.getElementById( 'topNav' ).style.display = 'none';
}
if (document.getElementById('secondNav') != null){
document.getElementById( 'secondNav' ).style.display = 'none';
}

} else {
	
document.getElementById( 'topHeader' ).style.display = 'block';
if (document.getElementById('topNav') != null){
document.getElementById( 'topNav' ).style.display = 'block';
}
if (document.getElementById('secondNav') != null){
document.getElementById( 'secondNav' ).style.display = 'block';
}

}
});
}
}


/*
// to top form
if (conf["confDevice"] == 'mobile'){
if (document.getElementById('searchPage') != null&&document.getElementById('form') != null){
var getclick2 = document.getElementById('form');
document.addEventListener('click', function(event) {
if (getclick2.contains(event.target)) {
//document.getElementById('topSearchWrapper').style.display = 'none';
document.getElementById('searchPage').classList.remove('contentCenter');
document.getElementById('searchPage').classList.add('content');
} else {
//document.getElementById('topSearchWrapper').style.display = 'block';
document.getElementById('searchPage').classList.remove('content');
document.getElementById('searchPage').classList.add('contentCenter');
}
});
}
}*/
