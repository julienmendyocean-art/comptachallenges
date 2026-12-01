'use strict';
/* Compta Challenge V4: offline features + citations originales actualisées 29/11/2026. */
(() => {
 const jokes=[
  "Petit à petit, l'oiseau fait son nid… et le comptable rapproche ses pièces.",
  "Qui ne tente rien n'a rien ; qui ne justifie rien a une anomalie.",
  "L'union fait la force, surtout quand les débits égalent les crédits.",
  "Après la pluie vient le beau temps ; après la clôture, le café.",
  "Mieux vaut prévenir que guérir : contrôlez la facture avant le paiement.",
  "Rome ne s'est pas faite en un jour ; un bilan non plus.",
  "Les bons comptes font les bons amis… et les bons rapprochements.",
  "À cœur vaillant, rien d'impossible ; à compte lettré, moins de relances.",
  "Il n'y a pas de petites économies, seulement des justificatifs bien rangés.",
  "Le temps, c'est de l'argent ; le temps passé à chercher une facture aussi.",
  "Dans une série à suspense, le dernier épisode révèle le coupable ; en compta, c'est l'annexe.",
  "Même un super-héros a besoin d'une pièce justificative pour sauver la trésorerie.",
  "Le multivers est vaste ; pourtant, il n'existe qu'un seul bon solde bancaire.",
  "Mission accomplie : retrouver la facture avant le générique de fin.",
  "Dans le jeu des comptes, le boss final s'appelle toujours « écart inexpliqué ».",
  "Le streaming peut attendre : la déclaration de TVA, elle, a une échéance.",
  "Le suspense est insoutenable : qui a validé cette note de frais ?",
  "La meilleure saison d'une entreprise ? Celle où la trésorerie reste positive.",
  "Un bon scénario a une intrigue ; un bon dossier comptable a ses justificatifs.",
  "Le twist final : la facture était dans le dossier « À classer ».",
  "Dans le sport, on vise le podium ; en compta, on vise l'équilibre.",
  "Un sprint de clôture ne remplace jamais une bonne préparation.",
  "Le VAR vérifie les images ; le comptable vérifie les pièces.",
  "Un mercato réussi ? Transférer les bonnes charges au bon exercice.",
  "La victoire se joue parfois à un centime ; le contrôle aussi.",
  "Le marathon de la compta se gagne avec régularité, pas au dernier kilomètre.",
  "Un bon collectif, c'est une équipe qui transmet ses justificatifs à temps.",
  "Le tableau d'affichage annonce zéro erreur : vérifiez quand même la balance.",
  "Le champion sait compter ses points ; le comptable sait compter ses soldes.",
  "Le fair-play financier commence par une comptabilité sincère.",
  "L'intelligence artificielle propose ; le professionnel contrôle et décide.",
  "Un prompt ne remplace ni une facture ni une règle du PCG.",
  "Même l'algorithme le plus brillant ne devine pas une pièce manquante.",
  "Automatiser une erreur, c'est simplement la faire plus vite.",
  "Le cloud garde les fichiers ; une bonne méthode garde le sens.",
  "Un tableur n'a pas d'intuition : vérifiez toujours les formules.",
  "La donnée est reine, mais la source reste son royaume.",
  "La sauvegarde est le super-pouvoir le moins spectaculaire et le plus utile.",
  "Le mot de passe le plus fort ne compense pas une mauvaise autorisation.",
  "Le numérique simplifie le travail quand la méthode est bien pensée.",
  "Le vrai pouvoir n'est pas de tout savoir, mais de savoir vérifier.",
  "Un compte d'attente n'est pas une résidence secondaire.",
  "Le 471 aime les mystères ; le contrôleur préfère les explications.",
  "La TVA collectée n'est pas un cadeau : elle attend sa déclaration.",
  "Une immobilisation dure ; une erreur d'amortissement aussi, si on la laisse.",
  "Le rapprochement bancaire, c'est le détective privé de la trésorerie.",
  "Un bon mémo tient sur une page ; une bonne compréhension reste longtemps.",
  "La paie se calcule avec précision et s'explique avec clarté.",
  "Le bulletin est une fiche de paie, pas une devinette.",
  "Le plafond de Sécurité sociale n'est pas un plafond de verre : il se calcule.",
  "Le meilleur raccourci vers la réussite, c'est une méthode solide.",
  "Apprendre, c'est accepter de corriger son premier raisonnement.",
  "La rigueur n'empêche pas l'humour ; elle évite juste les écarts.",
  "La curiosité ouvre les comptes ; la vérification les équilibre.",
  "Le savoir se partage, les erreurs se corrigent, les progrès s'additionnent.",
  "Un chiffre sans contexte raconte rarement toute l'histoire.",
  "La réussite n'est pas un coup de chance : c'est une suite de contrôles.",
  "Le meilleur bilan est celui qu'on peut expliquer simplement.",
  "Fin de saison : les comptes sont justes, et tout le monde peut souffler.",
  "On progresse plus vite quand on apprend de ses erreurs… et qu'on les documente."
];
 document.getElementById('quote-of-day').textContent=jokes[Math.floor(Math.random()*jokes.length)];

 const $=id=>document.getElementById(id);
 const originalStart=startUI;
 startUI=function(){
  originalStart();
  /* Les cartes PDF sont conservées telles que construites et contrôlées dans index.html. */
 };
 window.ccPickExam=()=>{document.getElementById('mode').value='exam';document.getElementById('start').click()};
 const docs={
  complet:{title:'PCG consolidé ANC — 1er janvier 2026',url:'https://www.anc.gouv.fr/files/anc/files/1_Normes_fran%C3%A7aises/Plans%20comptables/2026/PCG--1er-janvier-2026.pdf'}
 };
 const dialog=$('pdf-dialog'),frame=$('pdf-frame');
 for(const b of document.querySelectorAll('[data-pcg-doc]'))b.addEventListener('click',()=>{
  const doc=docs[b.dataset.pcgDoc];if(!doc)return;
  $('pdf-title').textContent=doc.title;
  const link=$('pdf-download');link.href=doc.url;link.removeAttribute('download');link.target='_blank';link.rel='noopener noreferrer';link.textContent='↗ Ouvrir le document officiel';
  frame.src=doc.url;
  if(typeof dialog.showModal==='function')dialog.showModal();else window.open(doc.url,'_blank','noopener');
 });

 const resourceSection=$('ressources');
 if(resourceSection)resourceSection.addEventListener('click',event=>{
  const button=event.target.closest('[data-preview-local]');if(!button)return;
  const file=button.dataset.previewLocal;
  if(!window.ComptaAllowedPdfPaths?.has(file))return;
  $('pdf-title').textContent=button.dataset.previewTitle||'Document de révision';
  const link=$('pdf-download');link.href=file+(['memos/04 - TVA et CA3.pdf','cartes-mentales/04 - TVA et CA3.pdf'].includes(file)?'?v=20261129-r12-3':'');link.textContent='⬇ Télécharger le PDF';link.setAttribute('download','');link.removeAttribute('target');
  frame.src=file+(['memos/04 - TVA et CA3.pdf','cartes-mentales/04 - TVA et CA3.pdf'].includes(file)?'?v=20261129-r12-3':'');
  if(typeof dialog.showModal==='function')dialog.showModal();else window.open(file,'_blank','noopener');
 });
 $('pdf-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>frame.removeAttribute('src'));
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
})();
