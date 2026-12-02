/* Android app only: make "save file" and "share" work inside the WebView.
   Web code creates a blob and clicks a download link; here we hand that file to the Android share sheet. */
(function(){
  function native(){return window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()}
  var orig=HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click=function(){
    var a=this;
    if(native()&&a.download&&a.href&&a.href.indexOf("blob:")===0){
      var P=Capacitor.Plugins||{};
      if(!P.Filesystem||!P.Share)return orig.apply(a,arguments);
      fetch(a.href).then(function(r){return r.blob()}).then(function(b){
        var fr=new FileReader();
        fr.onload=function(){
          var data=String(fr.result).split(",")[1];
          P.Filesystem.writeFile({path:a.download,data:data,directory:"CACHE"})
            .then(function(res){return P.Share.share({title:a.download,url:res.uri,dialogTitle:"Save or share"})})
            .catch(function(){});
        };
        fr.readAsDataURL(b);
      });
      return;
    }
    return orig.apply(a,arguments);
  };
})();
