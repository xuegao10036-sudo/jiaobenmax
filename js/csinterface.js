/* 精简版 CSInterface：只保留本项目用到的接口，不依赖官方 CSInterface.js */
(function (global) {

  var SystemPath = {
    USER_DATA: 'userData',
    COMMON_FILES: 'commonFiles',
    MY_DOCUMENTS: 'myDocuments',
    APPLICATION: 'application',
    EXTENSION: 'extension',
    HOST_APPLICATION: 'hostApplication'
  };

  function normalize(p) {
    if (!p) return '';
    p = decodeURI(p);
    if (p.indexOf('file:///') === 0) p = p.slice(8);
    else if (p.indexOf('file://') === 0) p = p.slice(7);
    // Windows 盘符修正：/C:/xxx -> C:/xxx
    if (/^\/[A-Za-z]:/.test(p)) p = p.slice(1);
    return p.replace(/\\/g, '/').replace(/\/+$/, '');
  }

  function CSInterface() {}

  CSInterface.prototype.isCEP = function () {
    return typeof global.__adobe_cep__ !== 'undefined';
  };

  CSInterface.prototype.getSystemPath = function (pathType) {
    try {
      return normalize(global.__adobe_cep__.getSystemPath(pathType));
    } catch (e) {
      return '';
    }
  };

  CSInterface.prototype.evalScript = function (script, callback) {
    if (!this.isCEP()) {
      if (callback) callback('ERR|当前不在 Illustrator 中运行（预览模式）');
      return;
    }
    try {
      global.__adobe_cep__.evalScript(script, callback || function () {});
    } catch (e) {
      if (callback) callback('ERR|' + e.message);
    }
  };

  CSInterface.prototype.getHostEnvironment = function () {
    try {
      return JSON.parse(global.__adobe_cep__.getHostEnvironment());
    } catch (e) {
      return {};
    }
  };

  CSInterface.prototype.getOSInformation = function () {
    try { return global.__adobe_cep__.getOSInformation(); } catch (e) { return ''; }
  };

  global.CSInterface = CSInterface;
  global.SystemPath = SystemPath;

})(window);
