/*
  _runner.jsx —— 面板的宿主端调度器
  作用：接收面板传来的脚本路径，用 $.evalFile 执行，并把错误回传给面板。
  说明：所有子脚本都已被包进 IIFE，函数名互不污染，可反复执行。
*/

var PANEL_JSX_DIR = '';

function panelInit(dir) {
  try {
    PANEL_JSX_DIR = String(dir).replace(/\\/g, '/').replace(/\/+$/, '');
    return 'OK';
  } catch (e) {
    return 'ERR|' + e.message;
  }
}

function panelRun(filePath) {
  try {
    var p = String(filePath).replace(/\\/g, '/');
    var f = new File(p);

    if (!f.exists) {
      return 'ERR|找不到脚本文件：' + p;
    }

    $.evalFile(f);
    return 'OK';
  } catch (e) {
    var msg = e && e.message ? e.message : String(e);
    var line = e && e.line ? '（第 ' + e.line + ' 行）' : '';
    return 'ERR|' + msg + line;
  }
}
