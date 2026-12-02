(function(root){
  function buildRequest(data){
    const enterprise=data.profile==='empresa';
    const lines=['Olá, M&D Transportes! Gostaria de atendimento pelo site.', 'Perfil: '+(enterprise?'Empresarial':'Particular')];
    const fields=[['Nome',data.name],['Necessidade',data.service],['Origem',data.origin],['Destino',data.destination],['Veículo / modelo',data.vehicle]];
    if(enterprise) fields.push(['Empresa',data.company],['Quantidade de veículos',data.quantity],['Objetivo',data.intent]);
    fields.push(['Observações',data.notes]);
    for(const [label,value] of fields) if(String(value??'').trim()) lines.push(label+': '+String(value).trim());
    return lines.join('\n');
  }
  function buildPreference(data){
    const choices={'01':'Versão 01','02':'Versão 02',combinar:'Combinar elementos das duas versões'};
    if(!Object.hasOwn(choices,data.choice)) throw new Error('Selecione uma das três opções.');
    return ['Olá, Bruno! Avaliei as propostas da M&D Transportes.','Minha preferência: '+choices[data.choice],data.notes?.trim()?'Observações: '+data.notes.trim():''].filter(Boolean).join('\n');
  }
  const api={buildRequest,buildPreference};
  if(typeof module==='object'&&module.exports) module.exports=api; else root.MDMessages=api;
})(typeof globalThis!=='undefined'?globalThis:this);

