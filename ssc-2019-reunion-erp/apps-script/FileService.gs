function saveDataUrlFile(dataUrl,folderProperty,filenameBase,registrationId,category){
  if(!dataUrl)return null;const m=String(dataUrl).match(/^data:([^;]+);base64,(.+)$/);if(!m)throw new Error('Invalid uploaded file format.');
  const mime=m[1].toLowerCase(),allowed={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','application/pdf':'pdf'};if(!allowed[mime])throw new Error('Unsupported file type.');
  const bytes=Utilities.base64Decode(m[2]);if(bytes.length>5*1024*1024)throw new Error('File size exceeds 5 MB.');
  const folderId=getProjectProperty(folderProperty,'');if(!folderId)throw new Error('Drive folder is not configured.');
  const name=filenameBase+'.'+allowed[mime],file=DriveApp.getFolderById(folderId).createFile(Utilities.newBlob(bytes,mime,name));
  appendObject(APP.SHEETS.FILES,{FILE_INDEX_ID:newId('FILE'),REGISTRATION_ID:registrationId,CATEGORY:category,FILE_ID:file.getId(),FILE_NAME:name,MIME_TYPE:mime,CREATED_AT:nowIso(),STATUS:'ACTIVE'});
  return{fileId:file.getId(),fileName:name,mimeType:mime};
}
function readFileAsDataUrl(fileId){if(!fileId)return'';const b=DriveApp.getFileById(String(fileId)).getBlob();return'data:'+b.getContentType()+';base64,'+Utilities.base64Encode(b.getBytes());}
function moveFileToDeleted(fileId){if(!fileId)return;const target=getProjectProperty('FOLDER_DELETED','');if(target)DriveApp.getFileById(String(fileId)).moveTo(DriveApp.getFolderById(target));}
