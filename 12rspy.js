
let autopl=false;
let intervalid;

function autoplay()
{
    if(!autopl)
    {
    intervalid=setInterval(function()
{
    const ply=myf();
    player(ply);
    autopl=true;

},1000);
}
else{
    clearInterval(intervalid);
    autopl=false;
}
}


document.querySelector('.js-rock-btn').addEventListener('click',()=>{player('Rock')});

document.querySelector('.js-paper-btn').addEventListener('click',()=>{player('Paper')});

document.querySelector('.js-scissors-btn').addEventListener('click',()=>{player('Scissors')});

document.body.addEventListener('keydown',(event)=>{
    if(event.key==='r'){
        player('Rock');
    }
    else if(event.key==='p')
    {
        player('Paper');
    }
    else if(event.key==='s')
    {
        player('Scissors');
    }
})


function rest(){
        document.querySelector('.B').innerHTML=``
    }

   
     let score=
        JSON.parse(localStorage.getItem('score')) || { Win:0, Lost:0, Tie:0};
        
     document.querySelector('.A').innerHTML=`Wins: ${score.Win}
      Loss: ${score.Lost} Ties: ${score.Tie}`;



    function scup(res)
    {
        score.Win=0;
        score.Lost=0;
        score.Tie=0;
        alert('Score Reset Successfully');
        console.log(`Wins: ${score.Win} loss:${score.Lost} Ties: ${score.Tie}`);
    
    }


    function player(play)
        {
            const com=myf();
            let res='';
        
        if (play==='Scissors')
            {
            if(com==='Rock')
            {
            res='You Lose';
            }
            else if(com==='Paper')
            {
            res='You Win';
            }
            else if(com==='Scissors')
            {
            res='Tie';
           
            }


        }

    else if(play==='Paper')
        {
            if(com==='Rock')
            {
            res='You Lose'; 
        
            
            }
            else if(com==='Paper')
            {
            res='Tie';
           
            }
            else if(com==='Scissors')
            {
            res='You Win';
            
            }
            
            
        }

    else if(play==='Rock')
        {
            if(com==='Rock')
            {
            res='Tie';
            }
            else if(com==='Paper')
            {
            res='You Lose';
          
            }
            else if(com==='Scissors')
            {
            res='You Win';
            }
        }
        if(res==='You Win')
        {
            score.Win+=1;
        }
        else if(res==='You Lose'){
            score.Lost+=1;
        }
        else if(res==='Tie')
        {
            score.Tie+=1
        }

        

        localStorage.setItem('score',JSON.stringify(score));
        console.log(localStorage.getItem('score'));

        console.log('Computer chose: '+com);
        console.log(res);
        console.log(`Wins: ${score.Win} Losses: ${score.Lost} Ties: ${score.Tie}`);
        document.querySelector('.B').innerHTML=`${res}`;
        document.querySelector('.C').innerHTML=`
        You
        <img src="imgs/${play}-emoji.png" class="imq">
        <img src="imgs/${com}-emoji.png" class="imq">
        Computer`;

        upsd();

        /*alert(`Computer Move : ${com} and Your move: ${play} Result: ${res}      Wins: ${score.Win} Losses: ${score.Lost} Ties: ${score.Tie}`);*/
        



    }
    function upsd()
    {
         document.querySelector('.A').innerHTML=`Wins: ${score.Win}
      Loss: ${score.Lost} Ties: ${score.Tie}`;

    }

   
    
    function myf()
    {
    const rand=Math.random(0,1);
    if(rand>=0 && rand<=0.3)
    {
    com='Rock';
    }
    else if(rand>0.3 && rand<=0.6)
    {
    com='Paper';
    }
    else if(rand>0.6&& rand<=1)
    {
    com='Scissors';
    }

    return com;
    }