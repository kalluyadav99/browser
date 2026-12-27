const { contextBridge } = require('electron');

// Expose any safe APIs here in the future
contextBridge.exposeInMainWorld('browserAPI', {
  // Example for later features:
  // getVersion: () => process.versions.electron
});
