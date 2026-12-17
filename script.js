const photoInput=document.getElementById('photo');
const preview=document.getElementById('preview');
const uploadPrompt=document.getElementById('uploadPrompt');
const removePhoto=document.getElementById('removePhoto');
const promptBox=document.getElementById('prompt');
const strength=document.getElementById('strength');
const strengthValue=document.getElementById('strengthValue');
const message=document.getElementById('message');
const apiUrlInput=document.getElementById('apiUrl');
const apiKeyInput=document.getElementById('apiKey');
const modeSelect=document.getElementById('mode');
let selectedFile=null, objectUrl=null;

apiUrlInput.value=localStorage.getItem('aiStudioApiUrl')||'';
apiKeyInput.value=localStorage.getItem('aiStudioApiKey')||'';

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
  message.textContent='Photo ready. Add your prompt and connect the backend.';
});
removePhoto.addEventListener('click',()=>{
  selectedFile=null;photoInput.value='';preview.hidden=true;preview.removeAttribute('src');
  uploadPrompt.hidden=false;removePhoto.hidden=true;
  if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=null;
  message.textContent='Photo removed.';
});
strength.addEventListener('input',()=>strengthValue.textContent=strength.value+'%');
document.getElementById('clearPrompt').addEventListener('click',()=>promptBox.value='');
document.getElementById('saveBackend').addEventListener('click',()=>{
  localStorage.setItem('aiStudioApiUrl',apiUrlInput.value.trim().replace(/\/+$/,''));
  localStorage.setItem('aiStudioApiKey',apiKeyInput.value.trim());
  message.textContent='Backend URL and key saved only in this browser.';
});
document.getElementById('generate').addEventListener('click',async()=>{
  const base=apiUrlInput.value.trim().replace(/\/+$/,'');
  const key=apiKeyInput.value.trim();
  const prompt=promptBox.value.trim();
  const mode=modeSelect.value;
  if(!base||!key){message.textContent='Open “Connect free temporary GPU backend” and enter its URL and private key.';return;}
  if(!prompt){message.textContent='Please enter a prompt.';return;}
  if(mode==='image'&&!selectedFile){message.textContent='Upload a photo for image-to-image, or select Text-to-image mode.';return;}
  const data=new FormData();
  data.append('mode',mode);data.append('prompt',prompt);
  data.append('strength',String(Number(strength.value)/100));
  if(mode==='image'&&selectedFile)data.append('image',selectedFile);
  const button=document.getElementById('generate');
  button.disabled=true;button.textContent='Generating…';message.textContent='Sending your request to the GPU. This can take a few minutes.';
  try{
    const response=await fetch(base+'/generate',{method:'POST',headers:{'Authorization':'Bearer '+key},body:data});
    if(!response.ok){let detail='Backend error '+response.status;try{const j=await response.json();detail=j.detail||detail;}catch{}throw new Error(detail);}
    const blob=await response.blob();
    const resultUrl=URL.createObjectURL(blob);
    const result=document.getElementById('result');
    const empty=document.getElementById('resultEmpty');
    const download=document.getElementById('download');
    result.src=resultUrl;result.hidden=false;empty.hidden=true;
    download.href=resultUrl;download.hidden=false;
    message.textContent='Image generated! Use Download image to save it.';
  }catch(err){message.textContent='Could not generate: '+err.message+'. Check that the notebook is still running and the backend URL/key are correct.';}
  finally{button.disabled=false;button.textContent='✦  Generate image';}
});
