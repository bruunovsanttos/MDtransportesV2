# M&D Transportes — versão 02

Proposta independente em HTML, CSS e JavaScript, sem build, bibliotecas de runtime ou envio automático. Projeto original consultado somente para leitura.

## Visualizar

Execute Iniciar-apresentacao.cmd na pasta irmã MDTransportes-Apresentacao. Node.js deve estar instalado. Endereços:

- Original: http://localhost:8088/v1/
- V2: http://localhost:8088/v2/
- Comparação: http://localhost:8088/apresentacao/

Também é possível abrir index.html diretamente ou servir esta pasta com qualquer servidor estático. A V2 contém todos os seus próprios assets.

## Arquivos

- index.html: conteúdo e formulários semânticos.
- style.css: identidade, layouts responsivos e movimento reduzido.
- script.js: menu e formulário por perfil.
- messages.js: composição pura das mensagens, utilizável no navegador e em Node.
- assets/: fotos e logos copiados do original; cases e textura recortados do PDF institucional.
- tests/messages.test.cjs: execute node --test tests/messages.test.cjs.

## Fontes e limites editoriais

O slogan e os dados oficiais vêm do site original. A apresentação em Downloads, Apresentação M-D Transportes.pdf, contém a identidade, estrutura própria e parceiros (página 5), GCM (6), indicadores históricos (7), Hummer/importados (8), clientes (9), apoio social (10). O PDF é rasterizado: os recortes dos cases conservam a resolução disponível, sem fotos genéricas.

Indicadores: 2023 mais de 8.100; 2024 mais de 12.500; 2025 mais de 5.600, período parcial. Não representam volumes atuais. Não foram inventados ano de fundação, endereço de rua, quantidades da frota, capacidade, prazos ou cobertura de seguro.

A informação de apoio social está identificada como registro institucional. Confirmar continuidade com a empresa antes da publicação. A prévia MD-Transportes-previa-v2.html não foi localizada nas pastas consultadas. Não foram incluídos depoimentos ilustrativos do original.

## Formulário

Nome, origem e destino são obrigatórios para particulares. Proposta empresarial exige também empresa e quantidade. Reunião e contato empresarial permitem rota e quantidade em branco. O campo de empresa é desabilitado para particular e seu conteúdo não entra na mensagem. Qualquer edição invalida a prévia anterior.

Preparar mensagem não envia dados. Abrir no WhatsApp prepara uma conversa com o canal oficial (11) 95748-9229. O visitante confirma o envio no aplicativo. Não há backend nem armazenamento dos dados do formulário.

Proposta local com noindex,nofollow; revisar esses metadados e confirmar conteúdo somente quando houver autorização de publicação. Nenhum commit, push ou deploy foi realizado.

## Regressão de interface opcional

qa/meeting-regression.cjs valida reunião/contato sem rota e proposta com dados operacionais obrigatórios. Requer Playwright disponível no ambiente de QA; nenhuma dependência foi instalada no projeto. Execute node qa/meeting-regression.cjs com o servidor ativo. PLAYWRIGHT_MODULE, CHROMIUM_PATH e V2_URL permitem indicar runtime existente, navegador e endereço.
