const RPC=require('discord-rpc');
const clientId='PUT_APPLICATION_ID_HERE';
RPC.register(clientId);
const rpc=new RPC.Client({transport:'ipc'});
rpc.on('ready',()=>{
rpc.setActivity({
details:'# - AssassinTeam [ Is Back ]',
state:'Assassin333',
largeImageKey:'tex_logo',
largeImageText:'Tex',
smallImageKey:'game',
smallImageText:'Playing',
startTimestamp:new Date(),
buttons:[{label:'AssassinTeam',url:'https://discord.gg/yourinvite'}]
});
});
rpc.login({clientId});