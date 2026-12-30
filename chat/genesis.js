// Gênesis — memória/origem da conversa (parte do Chat Ao Vivo, sem API)
window.KORVIL_CHAT_PARTS=window.KORVIL_CHAT_PARTS||{};
window.KORVIL_CHAT_PARTS['Gênesis']={nome:'Gênesis',funcao:'memória/origem da conversa',
guardar(quem,texto){const m=JSON.parse(localStorage.getItem('korvil-genesis-chat')||'[]');m.push({quem,texto,quando:Date.now()});localStorage.setItem('korvil-genesis-chat',JSON.stringify(m.slice(-200)))},
lembrar(){return JSON.parse(localStorage.getItem('korvil-genesis-chat')||'[]')}
};
