const startBtn = document.getElementById("start-btn");

const resetBtn = document.getElementById("reset-btn");


const randomNum  = document.getElementById("random-number");

let players =[
    {
        name:"player1",
        balance:500,
        guess:null
    },
    {
        name:"player2",
        balance:500,
        guess:null
    },
    {
        name:"player3",
        balance:500,
        guess:null
    }
]


startGame = () => {

    for(let player of players){
        if(player.balance < 100){
            alert(player.name + " is not eligible to play due to low balance..." + player.balance);

            return;
        }
    }

    players[0].guess = Number(document.getElementById("player1-guess").value);
    console.log(players[0].guess);
    players[1].guess = Number(document.getElementById("player2-guess").value);
    console.log(players[1].guess);
    players[2].guess = Number(document.getElementById("player3-guess").value);
    console.log(players[2].guess);



    // randomNum

    // let randomNumberGen = Math.ceil(Math.random()*20);

    let randomNumberGen = Math.floor(Math.random()*10) + 1;

    randomNum.textContent = randomNumberGen;


 let winners=[];

    players.forEach(player=>{
        if(player.guess === randomNumber){

            winners.push(player);
        }
    });



    players.forEach(player=>{

        player.balance -= 100;

    });




}



resetGame =() => {
    document.getElementById("player1-guess").value = "";
    document.getElementById("player2-guess").value = "";
    document.getElementById("player3-guess").value = "";
}