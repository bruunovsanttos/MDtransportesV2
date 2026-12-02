const {test}=require('node:test');
const assert=require('node:assert/strict');
const {buildRequest,buildPreference}=require('../messages.js');
test('particular: inclui rota, veículo e preserva acentos sem campos empresariais',()=>{
  const text=buildRequest({profile:'particular',name:'João',service:'Transporte de veículos',origin:'São Paulo',destination:'Santos',vehicle:'Sedã',company:'Campo oculto'});
  assert.match(text,/João/); assert.match(text,/São Paulo/); assert.match(text,/Santos/); assert.match(text,/Sedã/); assert.doesNotMatch(text,/Campo oculto/);
});
test('empresa: inclui empresa, quantidade e reunião',()=>{
  const text=buildRequest({profile:'empresa',name:'Ana',company:'Empresa teste',quantity:'12',intent:'Solicitar reunião',service:'Transporte de frotas'});
  assert.match(text,/Empresa teste/); assert.match(text,/12/); assert.match(text,/Solicitar reunião/);
});
test('preferência: aceita as três opções, rejeita ausência e conserva texto como texto',()=>{
  for(const choice of ['01','02','combinar']) assert.match(buildPreference({choice,notes:'<teste> & revisão'}),/<teste> & revisão/);
  assert.throws(()=>buildPreference({choice:''}),/Selecione/);
  assert.match(buildPreference({choice:'combinar'}),/combinar/i);
});
