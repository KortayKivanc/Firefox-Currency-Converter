
browser.contextMenus.create({
    id: "currencyExchangerMenu",
    title: "Exchange Currency",
    contexts: ["selection"]
    });


browser.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "currencyExchangerMenu" ) {
    browser.tabs.sendMessage(tab.id, {action: "processSelection", selection: info.selectionText});
    
  }
});