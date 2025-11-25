statusMatch(100, 20);

function statusMatch(qVitory, qLose) {
    let nivel = qVitory - qLose;

    if (nivel < 10) {
        console.log(`O Herói tem saldo de *${qVitory} vitórias* e está no nível *${nivel}*. Seu rank é *Ferro*`);
    } else if (qVitory >= 11 && qVitory <= 20) {
        console.log(`O Herói tem saldo de *${qVitory} vitórias* e está no nível *${nivel}*. Seu rank é *Bronze*`);     
    } else if (qVitory >= 21 && qVitory <= 50) {
        console.log(`O Herói tem saldo de *${qVitory} vitórias* e está no nível *${nivel}*. Seu rank é *Prata*`);
    } else if (qVitory >= 51 && qVitory <= 80) {
        console.log(`O Herói tem saldo de *${qVitory} vitórias* e está no nível *${nivel}*. Seu rank é *Ouro*`);
    } else if (qVitory >= 81 && qVitory <= 90) {
        console.log(`O Herói tem saldo de *${qVitory} vitórias* e está no nível *${nivel}*. Seu rank é *Diamante*`);
    } else if (qVitory >= 91 && qVitory <= 100) {
        console.log(`O Herói tem saldo de *${qVitory} vitórias* e está no nível *${nivel}*. Seu rank é *Lendário*`);
    } else {
        console.log(`O Herói tem saldo de *${qVitory} vitórias* e está no nível *${nivel}*. Seu rank é *Imortal*`);
    }
    
}