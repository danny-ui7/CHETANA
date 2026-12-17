const APP_NAME = 'CHETANA';
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // cautious app-side limit: 10 MB

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('CHETANA | Kannada Church Media Library')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function setupChetana() {
  const props = PropertiesService.getScriptProperties();
  let folderId = props.getProperty('CHETANA_FOLDER_ID');
  if (folderId) {
    const existing = DriveApp.getFolderById(folderId);
    Logger.log('CHETANA folder already configured: ' + existing.getUrl());
    return existing.getUrl();
  }
  const folder = DriveApp.createFolder('CHETANA_MEDIA');
  props.setProperty('CHETANA_FOLDER_ID', folder.getId());
  Logger.log('Created CHETANA_MEDIA: ' + folder.getUrl());
  return folder.getUrl();
}

function getMedia() {
  const folder = getMediaFolder_();
  const files = folder.getFiles();
  const output = [];
  while (files.hasNext()) {
    const file = files.next();
    const description = file.getDescription() || '';
    let meta = {};
    try { meta = JSON.parse(description); } catch (e) {}
    output.push({
      id: file.getId(),
      name: file.getName(),
      category: meta.category || 'Other Hymns',
      type: meta.type || inferType_(file.getName()),
      mimeType: file.getMimeType(),
      url: file.getUrl(),
      previewUrl: 'https://drive.google.com/file/d/' + file.getId() + '/view',
      directUrl: 'https://drive.google.com/uc?export=download&id=' + file.getId(),
      size: file.getSize(),
      created: file.getDateCreated().toISOString()
    });
  }
  output.sort((a, b) => a.name.localeCompare(b.name));
  return output;
}

function ownerLogin(password) {
  const saved = PropertiesService.getScriptProperties().getProperty('CHETANA_OWNER_PASSWORD');
  if (!saved) throw new Error('Owner password is not configured. Follow the setup guide first.');
  if (!password || !constantTimeEqual_(String(password), saved)) {
    throw new Error('Incorrect password.');
  }
  const token = Utilities.getUuid() + Utilities.getUuid();
  CacheService.getScriptCache().put('owner:' + token, '1', 21600);
  return token;
}

function uploadMedia(payload, token) {
  requireOwner_(token);
  if (!payload || !payload.name || !payload.base64) throw new Error('Choose a file first.');
  const bytes = Utilities.base64Decode(payload.base64);
  if (bytes.length > MAX_UPLOAD_BYTES) throw new Error('This app currently accepts files up to 10 MB each. Please use a smaller file.');
  const safeName = String(payload.name).replace(/[\\/\\0]/g, '_').trim();
  const allowed = /\.(mp3|wav|m4a|ppt|pptx)$/i;
  if (!allowed.test(safeName)) throw new Error('Only MP3, WAV, M4A, PPT and PPTX files are supported.');
  const mime = payload.mimeType || 'application/octet-stream';
  const blob = Utilities.newBlob(bytes, mime, safeName);
  const file = getMediaFolder_().createFile(blob);
  const category = String(payload.category || 'Other Hymns').slice(0, 80);
  const type = /\.(ppt|pptx)$/i.test(safeName) ? 'presentation' : 'audio';
  file.setDescription(JSON.stringify({category: category, type: type}));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return {id: file.getId(), name: file.getName(), url: file.getUrl(), category: category, type: type};
}

function deleteMedia(fileId, token) {
  requireOwner_(token);
  const folder = getMediaFolder_();
  const file = DriveApp.getFileById(String(fileId));
  let belongs = false;
  const parents = file.getParents();
  while (parents.hasNext()) {
    if (parents.next().getId() === folder.getId()) belongs = true;
  }
  if (!belongs) throw new Error('This file is not inside CHETANA_MEDIA.');
  file.setTrashed(true);
  return true;
}

function getMediaFolder_() {
  const id = PropertiesService.getScriptProperties().getProperty('CHETANA_FOLDER_ID');
  if (!id) throw new Error('CHETANA storage is not set up. Run setupChetana() first.');
  return DriveApp.getFolderById(id);
}

function requireOwner_(token) {
  if (!token || CacheService.getScriptCache().get('owner:' + token) !== '1') {
    throw new Error('Owner session expired. Please log in again.');
  }
}

function inferType_(name) {
  return /\.(ppt|pptx)$/i.test(name) ? 'presentation' : 'audio';
}

function constantTimeEqual_(a, b) {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i++) result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return result === 0;
}