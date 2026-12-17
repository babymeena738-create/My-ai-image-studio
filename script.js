const photoInput=document.getElementById('photo');
const preview=document.getElementById('preview');
const uploadPrompt=document.getElementById('uploadPrompt');
const removePhoto=document.getElementById('removePhoto');
const promptBox=document.getElementById('prompt');
const strength=document.getElementById('strength');
const strengthValue=document.getElementById('strengthValue');
const message=document.getElementById('message');
let selectedFile=null, objectUrl=null;

photoInput.addEventListener('change',()=>{
  const file=photoInput.files?.[0];
  if(!file)return;
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)){
    message.textContent='Please choose a JPG, PNG or WEBP image.';photoInput.value='';return;
  }
  selectedFile=file;
  if(objectUrl)URL.revokeObjectURL(objectUrl);
  objectUrl=URL.createObjectURL(file);
  preview.src=objectUrl;preview.hidden=false;uploadPrompt.hidden=true;removePhoto.hidden=false;
  message.textContent='Photo ready. Now describe the transformation.';
});
removePhoto.addEventListener('click',()=>{
  selectedFile=null;photoInput.value='';preview.hidden=true;preview.removeAttribute('src');
  uploadPrompt.hidden=false;removePhoto.hidden=true;
  if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=null;
  message.textContent='Photo removed.';
});
strength.addEventListener('input',()=>strengthValue.textContent=strength.value+'%');
document.getElementById('clearPrompt').addEventListener('click',()=>promptBox.value='');
document.getElementById('generate').addEventListener('click',()=>{
  if(!selectedFile){message.textContent='Please upload a photo first.';return;}
  if(!promptBox.value.trim()){message.textContent='Please describe the edit you want.';return;}
  message.textContent='The website interface is ready, but AI generation is not connected yet. A compatible backend/API is required; GitHub Pages only hosts this website.';
});
