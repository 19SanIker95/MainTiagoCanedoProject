// Cifra o texto secreto do livro. Só a resposta certa à pergunta o consegue abrir.
// Uso: node cifrar.mjs "<resposta>" segredo.html
// Copie o resultado para a constante `segredo` em index.html e não publique o segredo.html.
import {readFileSync} from 'node:fs';
const [resposta,ficheiro]=process.argv.slice(2);
if(!resposta||!ficheiro){console.error('Uso: node cifrar.mjs "<resposta>" segredo.html');process.exit(1)}
const b64=x=>Buffer.from(x).toString('base64');
const limpa=resposta.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const sal=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(limpa),'PBKDF2',false,['deriveKey']);
const chave=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:sal,iterations:600000},base,{name:'AES-GCM',length:256},false,['encrypt']);
const dados=await crypto.subtle.encrypt({name:'AES-GCM',iv},chave,readFileSync(ficheiro));
console.log(JSON.stringify({sal:b64(sal),iv:b64(iv),dados:b64(dados)}));
