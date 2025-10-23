// leitor de qr code
const qrcode = require('qrcode-terminal');
const { Client, Buttons, List, MessageMedia } = require('whatsapp-web.js'); // Mudança Buttons
const client = new Client();
// serviço de leitura do qr code
client.on('qr', qr => {
    qrcode.generate(qr, {small: true});
});
// apos isso ele diz que foi tudo certo
client.on('ready', () => {
    console.log('Tudo certo! WhatsApp conectado.');
});
// E inicializa tudo 
client.initialize();

const delay = ms => new Promise(res => setTimeout(res, ms)); // Função que usamos para criar o delay entre uma ação e outra

// Funil

client.on('message', async msg => {

    if (msg.body.match(/(menu|Menu|dia|tarde|noite|oi|Oi|Olá|olá|ola|Ola)/i) && msg.from.endsWith('@c.us'))  {

        const chat = await msg.getChat();
    
        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        const contact = await msg.getContact(); //Pegando o contato
        const name = contact.pushname; //Pegando o nome do contato
        await client.sendMessage(msg.from,'Olá!' + name.split(" ")[0] + ' Sou o assistente virtual da Área de Residuos. Como posso te ajudar hoje? Por favor, digite uma das opções abaixo:\n\n1 - Solicitação de Caixas\n2 - Solicitar Agendamentos (Caçambas RollOn)\n3 - MTR\n4 - Nota Fiscal\n5 - Plataforma Azul\n6 - Outros'); //Primeira mensagem de texto
     
       // await delay(3000); //delay de 3 segundos
       // await chat.sendStateTyping(); // Simulando Digitação
       // await delay(5000); //Delay de 5 segundos       
    


    if (msg.body !== null && msg.body === '1' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*Por favor, digite uma das opções abaixo:*\n\n1 - Substituição de uma Caixa\n2 - Solicitação de uma Nova Caixa\n');

    if (msg.body !== null && msg.body === '1' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat()    

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Certo! SUBSTITUIÇÃO de uma caixa! Para realizar a substituição, preciso que me informe:\n Onde a caixa esta localizada?\n Se será apenas uma unidade\n Envie uma foto do local onde ela se encontra\n\n');
    }

    if (msg.body !== null && msg.body === '2' && msg.from.endsWith('@c.us')) { 
        const chat = await msg.getChat() 

        await delay(3000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'Perfeito! SOLICITAÇÃO de uma nova caixa! Para realizar a solicitação, preciso que me informe:\n Onde a caixa será colocada?\n Se será apenas uma unidade\n Envie uma foto do local onde ela será colocada\n\n');
    }   
        // await delay(3000); //delay de 3 segundos
        // await chat.sendStateTyping(); // Simulando Digitação
        // await delay(3000);
        // await client.sendMessage(msg.from, 'Link para cadastro: https://site.com');


    if (msg.body !== null && msg.body === '2' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*Solicitar Agendamentos (Caçambas RollOn)*\nTudo bem! Para prosseguir com o agendamento, preciso das seguintes informações:\n Qual o material que será destinado?\n Por quanto tempo a caçamba ficará no local?\n E se o posicionamento da caçamba não irá atrapalhar a via\n Envie uma foto do local onde ela será colocada');

    }

    if (msg.body !== null && msg.body === '3' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*MTR*\n\nPor favor, selecione uma das opções:\n 1 - Gerador\n 2 - Destinador');
    
    if (msg.body !== null && msg.body === '1' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat()
        
        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*GERADOR*\n\nPor favor, descreva o ocorrido e envie junto:\n O número do MTR\n O número da nota fiscal correspondente');
    
        if (msg.body !== null && msg.body === '2' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat()
        
        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*DESTINADOR*\n\nPor favor, descreva o ocorrido e envie junto:\n O número do MTR\n O número da nota fiscal vinculada');
    }

    if (msg.body !== null && msg.body === '4' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*NOTA FISCAL*\n\nCerto! Por favor, descreva o ocorrido e envie o número da NF para que possamos verificar.');       
    }

    if (msg.body !== null && msg.body === '5' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, '*PLATAFORMA AZUL*\n\nTudo bem! Por favor, descreva o ocorrido e me diga se foi aberto um chamado na plataforma. Se sim, envie tambem o npumero do chamado para acompanhamento. Se não, por favor, primeiramente abra o chamado na P.A.');
    }

    if (msg.body !== null && msg.body === '6' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(3000); //Delay de 3000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(3000);
        await client.sendMessage(msg.from, 'OUTROS.\n\nTudo bem! Por favor, descreva sua solicitação com o máximo de detralhes possíveis, para que eu possa direcionar corretamente seu atendimento.');
    }

});