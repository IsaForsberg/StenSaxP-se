let score = JSON.parse(localStorage.getItem('score')) || { 
            wins: 0,
            losses: 0,
            ties: 0,
        };

           updateScoreElement();

        /*
        if(!score){
        score = {
            wins: 0,
            losses: 0,
            ties: 0,
        }
        }
        */

        let isAutoPlaying = false
        let intervalId;

       // const autoPlay = ()=> {
        //};

        function autoPlay(){
          if(!isAutoPlaying){
             intervalId = setInterval(() => {
            const playerMove = pickComputerMove();
            playGame(playerMove);
          },1000);
          isAutoPlaying = true
          
          }else {
            clearInterval(intervalId);
            isAutoPlaying = false
          }
         
        }

        document.querySelector('.js-rock-button')
        .addEventListener('click',()=> {
            playGame('sten');
        });

        
        document.querySelector('.js-paper-button')
        .addEventListener('click',()=> {
            playGame('påse');
        });

        document.querySelector('.js-scissors-button')
        .addEventListener('click',()=> {
            playGame('sax');
        });

        document.querySelector('.js-reset-button')
        .addEventListener('click',()=> {
            score.wins = 0;
             score.losses = 0;  
            score.ties =0;
            localStorage.removeItem('score');
           updateScoreElement();
        });

         document.querySelector('.js-auto-play-button')
        .addEventListener('click',()=> {
            autoPlay();
            
        });


        document.body.addEventListener('keydown', (event)=>{
           if (event.key === 'r'){
            playGame('sten');
           }else if (event.key === 's'){
            playGame('sax')
           }else if(event.key === 'p'){
            playGame('påse')
           }
        });


        function playGame(playerMove) {
            const computerMove = pickComputerMove();

         let Resultat = '';


        if (playerMove === 'påse') {

            if(computerMove === 'sten'){
                Resultat ='Du vinner';
            }else if (computerMove === 'påse') {
                Resultat = 'Lika';
            } else if (computerMove === 'sax') {
                Resultat = 'Du förlorar';
            }


        } else if (playerMove === 'sax'){
            if(computerMove === 'sten')
            {
                Resultat ='Du förlorar';
            }else if (computerMove === 'påse')
            {
                Resultat = 'Du vinner ';
            } else if (computerMove === 'sax') 
            {
                Resultat = 'Lika';
            }


        } else if(playerMove === 'sten'){
             if(computerMove === 'sten'){
            Resultat ='Lika';
        }else if (computerMove === 'påse') {
            Resultat = 'Du förlorar';
        } else if (computerMove === 'sax') {
            Resultat = 'Du vinner';
        }

        }

        if (Resultat === 'Du vinner'){
            score.wins +=1;
        }else if (Resultat === 'Du förlorar'){
            score.losses += 1;
        }else if (Resultat === 'Lika'){
            score.ties +=1;
        }

        localStorage.setItem('score', JSON.stringify(score));

           updateScoreElement ();

            document.querySelector('.js-result').innerHTML = Resultat;

            document.querySelector('.js-moves').innerHTML
            = `Du 
          <img src="images/${playerMove}-emoji.png" 
          class="move-icon">
          <img src="images/${computerMove}-emoji.png"
          class="move-icon">
          Datorn`;

    }

        function updateScoreElement (){
            document.querySelector('.js-score')
                .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
        }
        
    
      function pickComputerMove () {
        const randomNumber = Math.random();

     let computerMove = '';

        if (randomNumber >= 0 && randomNumber < 1/3) 
        {  computerMove = 'sten';
            
        } else if (randomNumber >= 1/3 && randomNumber < 2/3)
        {     computerMove = 'sax';
        
        }else if ( randomNumber >= 2/3 && randomNumber < 1) 
        {   computerMove = 'påse';
            
        }

        return computerMove;
      }