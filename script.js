document.getElementById('f').addEventListener('submit',function(e){
e.preventDefault();var d=new FormData(e.target);
var body='Nom : '+d.get('n')+'\nTéléphone : '+d.get('t')+'\nService : '+d.get('s')+'\n\n'+d.get('m');
location.href='mailto:baptistephilibert@icloud.com?subject='+encodeURIComponent('Demande de devis – '+d.get('s'))+'&body='+encodeURIComponent(body);
document.getElementById('msg').textContent='Votre application e-mail s’ouvre pour envoyer la demande.';
});

(function(){
var i=document.getElementById('ci-montant');if(!i)return;
function eur(n){return n.toLocaleString('fr-FR',{maximumFractionDigits:2})+' €';}
function maj(){var t=Math.max(0,Number(i.value)||0),a=Math.min(t,5000)/2;
document.getElementById('ci-total').textContent=eur(t);
document.getElementById('ci-aide').textContent=eur(a);
document.getElementById('ci-reste').textContent=eur(t-a);}
i.addEventListener('input',maj);
document.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){i.value=b.dataset.v;maj();};});
maj();
})();
