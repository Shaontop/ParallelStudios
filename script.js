const modal=document.getElementById('privacyModal');
const openButton=document.getElementById('privacyOpen');
const closeButton=document.getElementById('privacyClose');
openButton.addEventListener('click',()=>modal.showModal());
closeButton.addEventListener('click',()=>modal.close());
modal.addEventListener('click',event=>{if(event.target===modal)modal.close()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.open)modal.close()});