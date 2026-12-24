// Gives the email sign-in box (Netlify Identity) the EMDRA black and gold look.
(function(){
var css='@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&family=Jost:wght@400;500&display=swap");'
+':root{--baseColor:#141213;--subduedColor:#8f877a;--fontFamily:"Jost",system-ui,sans-serif}'
+'.modalContainer:before{background-color:#0b0a09!important}'
+'.modalContent{background:#1b1816!important;color:#ebe6dc;border:1px solid rgba(200,163,92,.35);border-radius:0!important;box-shadow:0 30px 80px rgba(0,0,0,.6)!important}'
+'.header .btnHeader{background:transparent!important;color:#8f877a!important;border-bottom:1px solid rgba(235,230,220,.15)!important;border-radius:0!important;font:500 22px/1.2 "Cormorant Garamond",Georgia,serif!important;padding-bottom:10px}'
+'.header .btnHeader.active,.header .btnHeader:focus{color:#ebe6dc!important;border-bottom-color:#c8a35c!important}'
+'.header .btnHeader:not(:only-child):hover{background:transparent!important;color:#ebe6dc!important}'
+'.formControl{background:#141213!important;color:#ebe6dc!important;border:1px solid rgba(235,230,220,.2)!important;border-radius:0!important}'
+'.formControl:focus{border-color:#c8a35c!important;box-shadow:none!important}'
+'.btn{background:#c8a35c!important;border:1px solid #c8a35c!important;color:#141213!important;border-radius:0!important;padding:12px!important;text-transform:uppercase;letter-spacing:.18em;font-size:13px!important;font-weight:500!important}'
+'.btn:hover{background:#d9b673!important}'
+'.btnLink{color:#c8a35c!important;border-bottom-color:rgba(200,163,92,.35)!important}'
+'.btnClose{background:transparent!important;color:#8f877a!important}.btnClose:hover{color:#ebe6dc!important}'
+'.flashMessage{background:#141213!important;color:#ebe6dc!important;border-radius:0}'
+'.infoText,.subheader{color:#ebe6dc!important}'
+'.callOut{display:none!important}';
function apply(){
 var f=document.getElementById("netlify-identity-widget"),d=f&&f.contentDocument;
 if(!d||!d.head||!d.body||!d.body.children.length)return false;
 if(!d.getElementById("emdra-identity")){var s=d.createElement("style");s.id="emdra-identity";s.textContent=css;d.head.appendChild(s)}
 return true;
}
var n=0;function wait(){if(!apply()&&n++<200)setTimeout(wait,150)}
if(window.netlifyIdentity){window.netlifyIdentity.on("init",wait);window.netlifyIdentity.on("open",function(){n=0;wait()})}
wait();
})();
