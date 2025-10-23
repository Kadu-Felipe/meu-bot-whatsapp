const qrcode = require('qrcode-terminal');
const { Client } = require('whatsapp-web.js');

const client = new Client();

// Armazena o estado de cada usuário
const userState = {};

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Tudo certo! WhatsApp conectado.');
});

client.initialize();

const delay = ms => new Promise(res => setTimeout(res, ms));

client.on('message', async msg => {
    if (!msg.from.endsWith('@c.us')) return;

    const chat = await msg.getChat();
    const contact = await msg.getContact();
    const name = contact.pushname?.split(" ")[0] || '';

    // Estado inicial
    if (!userState[msg.from]) {
        if (msg.body.match(/(menu|Menu|dia|tarde|noite|oi|Oi|Olá|olá|ola|Ola|teste|Teste)/i)) {
            userState[msg.from] = 'menu';
            await chat.sendStateTyping();
            await delay(2000);
            await client.sendMessage(
                msg.from,
                `Olá ${name}! 👋 Sou o assistente virtual da Área de Resíduos.\n\nEscolha uma opção:\n\n1️⃣ Solicitação de Caixas\n2️⃣ Solicitar Agendamentos (Caçambas RollOn)\n3️⃣ MTR\n4️⃣ Nota Fiscal\n5️⃣ Plataforma Azul\n6️⃣ Outros`);
        }
        return;
    }

    // Etapas do funil
    const state = userState[msg.from];

    if (state === 'menu') {
        switch (msg.body) {
            case '1':
                userState[msg.from] = 'caixas';
                await chat.sendStateTyping();
                await delay(2000);
                await client.sendMessage(
                    msg.from,
                    `*Por favor, escolha:*\n\n1️⃣ Substituição de uma Caixa\n2️⃣ Solicitação de uma Nova Caixa\n\n\n Para retornar digite *MENU*`);
                break;

            case '2':
                await chat.sendStateTyping();
                await delay(2000);
                await client.sendMessage(
                    msg.from,
                    `*Solicitar Agendamentos (Caçambas RollOn)*\n\nTudo bem! Para prosseguir com o agendamento, preciso das seguintes informações:\n\n 🧱 Qual o material que será destinado?\n📆 Por quanto tempo a caçamba ficará no local?\n🚧 E se o posicionamento da caçamba não irá atrapalhar a via.\n📸 Envie uma foto do local.\n\n\n Para retornar digite *MENU*`);
                delete userState[msg.from];
                break;

            case '3':
                userState[msg.from] = 'mtr';
                await chat.sendStateTyping();
                await delay(2000);
                await client.sendMessage(
                    msg.from,
                    `*MTR*\n\nPor favor, selecione uma das opções:\n1️⃣ Gerador\n2️⃣ Destinador\n\n\n Para retornar digite *MENU*`);
                break;

            case '4':
                await chat.sendStateTyping();
                await delay(2000);
                await client.sendMessage(msg.from, '*NOTA FISCAL*\n\nCerto! Por favor, descreva o ocorrido e envie o número da NF para que possamos verificar.\n\n\n Para retornar digite *MENU*');
                delete userState[msg.from];
                break;

            case '5':
                await chat.sendStateTyping();
                await delay(2000);
                await client.sendMessage(msg.from, '*PLATAFORMA AZUL*\n\nEntendido! Tudo bem! Por favor, descreva o ocorrido e me diga se foi aberto um chamado na plataforma. Se sim, envie tambem o npumero do chamado para acompanhamento. Se não, por favor, primeiramente abra o chamado na P.A.\n\n\n Para retornar digite *MENU*');
                delete userState[msg.from];
                break;

            case '6':
                await chat.sendStateTyping();
                await delay(2000);
                await client.sendMessage(msg.from, '*OUTROS*\n\nDescreva sua solicitação com o máximo de detalhes possíveis para que eu possa direcionar corretamente seu atendimento.\n\n\n Para retornar digite *MENU*');
                delete userState[msg.from];
                break;
        }
        return;
    }

    // Submenu: Solicitação de Caixas
    if (state === 'caixas') {
        switch (msg.body) {
            case '1':
                await chat.sendStateTyping();
                await delay(2000);
                await client.sendMessage(
                    msg.from,
                    'Certo! *SUBSTITUIÇÃO* de uma caixa.\nPor favor, escolha uma das opções abaixo:\n\n📍 Onde a caixa está localizada?\n📦 Se será apenas uma unidade.\n📸 Envie uma foto do local.\n\n\n Para retornar digite *MENU*'
                );
                delete userState[msg.from];
                break;

            case '2':
                await chat.sendStateTyping();
                await delay(2000);
                await client.sendMessage(
                    msg.from,
                    'Perfeito! *SOLICITAÇÃO* de uma nova caixa.\nPor favor, escolha uma das opções abaixo:\n\n📍 Onde a caixa será colocada?\n📦 Se será apenas uma unidade.\n📸 Envie uma foto do local.\n\n ⚠️ *Caso o material descartado seja diferente do habitual, identifique a caixa com o tipo de resíduo que será depositado*\n\n\n Para retornar digite *MENU*');
                delete userState[msg.from];
                break;
        }
                
        return;
    }

    // Submenu: MTR
    if (state === 'mtr') {
        switch (msg.body) {
            case '1':
                await chat.sendStateTyping();
                await delay(2000);
                await client.sendMessage(msg.from, '🧾 *GERADOR*\n\nPor gentileza, descreva o ocorrido e envie:\n🔢 Número do MTR\n💰 Número da nota fiscal correspondente\n\n\n Para retornar digite *MENU*');
                delete userState[msg.from];
                break;

            case '2':
                await chat.sendStateTyping();
                await delay(2000);
                await client.sendMessage(msg.from, '🧾 *DESTINADOR*\n\nPor gentileza, descreva o ocorrido e envie:\n🔢 Número do MTR\n💰 Número da nota fiscal vinculada\n\n\n Para retornar digite *MENU*');
                delete userState[msg.from];
                break;
        }

                await delay(12000);
                await client.sendMessage(
                msg.from,
                `*Sua solicitação foi recebida com sucesso.*\n\n\nInformamos que ela será analisada pela equipe responsável e entraremos em contato assim que possível.\n\n⚠️ As solicitações são atendidas por ordem de envio, portanto pedimos que aguarde o retorno.\n\n Lembramos que o envio repetido de mensagens não acelera o atendimento e pode, inclusive, reposicionar sua solicitação para o final da fila.\n\n Agradecemos a compreensão e colaboração! ♻️`);
                delete userState[msg.from]; // limpa o estado da conversa

            return;                

    }
});
