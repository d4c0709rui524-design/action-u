/* ACTION U 仕事スペースとの接続（閲覧数）。消さないでください。 */
(()=>{if(window.auInquiry)return;
const U='https://script.google.com/macros/s/AKfycbzUsyL8uuY3N9mdf8Lu1Lci7eH_6qMKy-xjRzuB12aiiugXFnrdE97I8VHAxF4-_3eh/exec';
let n=1;try{n=sessionStorage.auv?0:1;sessionStorage.auv=1}catch(e){}
if(location.protocol==='https:'&&!navigator.webdriver&&!/bot|crawl|spider|headless/i.test(navigator.userAgent))fetch(U,{method:'POST',mode:'no-cors',keepalive:true,body:JSON.stringify({s:'actionu',t:'v',n})}).catch(()=>{});
window.auInquiry=()=>Promise.resolve()})();
