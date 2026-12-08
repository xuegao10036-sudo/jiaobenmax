/* [panel] wrapped: RenameLayerAsText */
(function () {
/*
  RenameLayerAsText.jsx for Adobe Illustrator
  Description: The script renames the layers using the content of the TextFrame or its custom name
  Date: June, 2023
  Modification date: February, 2024
  Author: Sergey Osokin, email: hi@sergosokin.ru

  Installation: https://github.com/creold/illustrator-scripts#how-to-run-scripts

  Release notes:
  0.1.1 Removed input activation on Windows OS below CC v26.4
  0.1 Initial version

  Donate (optional):
  If you find this script helpful, you can buy me a coffee
  - via Buymeacoffee: https://www.buymeacoffee.com/aiscripts
  - via Donatty https://donatty.com/sergosokin
  - via DonatePay https://new.donatepay.ru/en/@osokin
  - via YooMoney https://yoomoney.ru/to/410011149615582

  NOTICE:
  Tested with Adobe Illustrator CC 2019-2025 (Mac/Win).
  This script is provided "as is" without warranty of any kind.
  Free to use, not for sale

  Released under the MIT license
  http://opensource.org/licenses/mit-license.php

  Check my other scripts: https://github.com/creold
*/

//@target illustrator
app.preferences.setBooleanPreference('ShowExternalJSXWarning', false); // Fix drag and drop a .jsx file

function main() {
  var CFG = {
        aiVers: parseFloat(app.version),
        isMac: /mac/i.test($.os)
      };

  if (!/illustrator/i.test(app.name)) {
    alert('运行环境错误\n请在 Adobe Illustrator 中运行此脚本', '脚本错误');
    return false;
  }

  if (!documents.length) {
    alert('没有文档\n请打开一个文档后重试', '脚本错误');
    return false;
  }

  var doc = activeDocument;

  // UI
  var win = new Window('dialog', 'Rename Layer As Text');
      win.alignChildren = ['fill', 'center'];

  var opts = win.add('group');
      opts.alignChildren = ['fill', 'center'];
  var isFirstRb = opts.add('radiobutton', undefined, '用第一段文本');
      isFirstRb.value = true;
  var isLastRb = opts.add('radiobutton', undefined, '最后一段文本');

  // Buttons
  var btns = win.add('group');
  var currBtn = btns.add('button', undefined, '当前图层', { name: 'ok' });
  var allBtn = btns.add('button', undefined, '全部');

  var copyright = win.add('statictext', undefined, '\u00A9 Sergey Osokin. Visit Github');
      copyright.justify = 'center';

  copyright.addEventListener('mousedown', function () {
    openURL('https://github.com/creold');
  });

  if (CFG.isMac || CFG.aiVers >= 26.4 || CFG.aiVers <= 17) {
    currBtn.active = true;
  }

  allBtn.onClick = function () {
    var _layers = app.activeDocument.layers;
    for (var i = 0, len = _layers.length; i < len; i++) {
      renameLayer(_layers[i], isFirstRb.value);
    }
    win.close();
  }

  currBtn.onClick = function () {
    renameLayer(app.activeDocument.activeLayer, isFirstRb.value);
    win.close();
  }

  win.center();
  win.show();
}

// Change layer name
function renameLayer(lay, isFirst) {
  var tfs = getTextFrames(lay.pageItems);
  if (!tfs.length) return;
  var tf = isFirst? tfs[0] : tfs[tfs.length - 1];
  if (tf.name != '') lay.name = tf.name;
  else lay.name = tf.contents.slice(0, 100);
}

// Get TextFrames array from collection
function getTextFrames(coll) {
  var tfs = [];
  for (var i = 0, len = coll.length; i < len; i++) {
    if (/text/i.test(coll[i].typename)) {
      tfs.push(coll[i]);
    } else if (/group/i.test(coll[i].typename)) {
      tfs = tfs.concat( getTextFrames(coll[i].pageItems) );
    }
  }
  return tfs;
}

// Open link in browser
function openURL(url) {
  var html = new File(Folder.temp.absoluteURI + '/aisLink.html');
  html.open('w');
  var htmlBody = '<html><head><META HTTP-EQUIV=Refresh CONTENT="0; URL=' + url + '"></head><body> <p></body></html>';
  html.write(htmlBody);
  html.close();
  html.execute();
}

// Run script
try {
  main();
} catch (err) { throw err; }
})();
