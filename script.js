const form=document.querySelector('#contact-form');
const status=document.querySelector('#form-status');
form.addEventListener('submit',(event)=>{
  event.preventDefault();
  const name=form.elements.name.value.trim();
  const email=form.elements.email.value.trim();
  const message=form.elements.message.value.trim();
  if(!name||!message||!email.includes('@')||!form.elements.email.checkValidity()){
    status.textContent='Заполни все поля и укажи корректный email с символом @.';
    if(!name)form.elements.name.focus();else if(!email.includes('@')||!form.elements.email.checkValidity())form.elements.email.focus();else form.elements.message.focus();
    return;
  }
  const subject=encodeURIComponent('Заявка на съёмку с сайта');
  const body=encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\n${message}`);
  status.textContent='Открываю почтовое приложение. Проверь письмо и нажми «Отправить».';
  window.location.href=`mailto:yaroslav07072007@icloud.com?subject=${subject}&body=${body}`;
});

const photoDialog=document.querySelector('.photo-dialog');
const photoView=photoDialog.querySelector('img');
document.querySelectorAll('.photo-open').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();photoView.src=link.href;photoView.alt=link.querySelector('img').alt;photoDialog.showModal();}));
photoDialog.querySelector('button').addEventListener('click',()=>photoDialog.close());
photoDialog.addEventListener('click',event=>{if(event.target===photoDialog)photoDialog.close();});
