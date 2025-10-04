let bird = document.querySelector('#bird');
let gravity = 0.5;
let speed = 3;

let gameContainerElement = document.querySelector('#gameContainer');

let birdProps = bird.getBoundingClientRect();
let background = gameContainerElement.getBoundingClientRect();

let gameState = 'start';
let message = document.querySelector('.message');
let text = document.querySelector('#text');
let button = document.querySelector('#startButton');
let score_val = document.querySelector('#scoreValue'); 

let birdOptions = document.querySelectorAll('.bird-option');
let selectedBirdImage = 'bird1.png'; 
let selectedBackgroundImage = 'bg1.png';
let selectedBlockImage = 'block1.png'; 

let bird_dy = 0; 

birdOptions.forEach(option => {
    option.addEventListener('click', () => {
        birdOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        
        selectedBirdImage = option.getAttribute('data-image');
        selectedBackgroundImage = selectedBirdImage.replace('bird', 'bg');
        selectedBlockImage = selectedBirdImage.replace('bird', 'block');
    });
});

document.addEventListener('keydown', (e) => {
    if (gameState === 'play' && e.key === ' ') { 
        bird_dy = -8;
    }
});

function startGame() {
    if (gameState != 'play') {
        gameState = 'play';
        message.classList.add('hidden');
        
        document.querySelectorAll('.pipe')
            .forEach((e) => {
                e.remove();
            });
            
        gameContainerElement.style.backgroundImage = `url('${selectedBackgroundImage}')`;
        bird.style.backgroundImage = `url('${selectedBirdImage}')`;

        if (score_val) score_val.innerHTML = '0'; 
        bird.style.top = '45%';
        bird_dy = 0; 
        play();
    }
}
function endGame() {
    gameState = 'End';
    message.classList.remove('hidden');
    text.innerText = 'Restart Game';
    
    gameContainerElement.style.backgroundImage = `url('bg1.png')`; 
}
button.addEventListener('click', startGame);

function play() {
    function move() {
        if (gameState != 'play') return;
        
        birdProps = bird.getBoundingClientRect(); 
        let collision_occurred = false;
        
        let pipe = document.querySelectorAll('.pipe');
        pipe.forEach((element) => {

            let pipeProps = element.getBoundingClientRect();

            if (pipeProps.right <= 0) {
                element.remove();
                return; 
            }
            
            if (
                birdProps.left < pipeProps.left + pipeProps.width &&
                birdProps.left + birdProps.width > pipeProps.left &&
                birdProps.top < pipeProps.top + pipeProps.height &&
                birdProps.top + birdProps.height > pipeProps.top
            ) {
                endGame();
                collision_occurred = true;
                return; 
            }
            
            if (
                pipeProps.right < birdProps.left && 
                element.increase_score === '1' 
            ) {
                score_val.innerHTML = parseInt(score_val.innerHTML || 0) + 1;
                element.increase_score = '0'; 
            }

            element.style.left = pipeProps.left - speed + 'px';
        });

        if (collision_occurred) return; 

        requestAnimationFrame(move);
    }
    requestAnimationFrame(move);

    function applyGravity() {
        if (gameState != 'play') return; 
        
        bird_dy = bird_dy + gravity;
        
        if (birdProps.top <= 0 || birdProps.bottom >= background.bottom) {
            endGame();
            return;
        }

        bird.style.top = birdProps.top + bird_dy + 'px';
        birdProps = bird.getBoundingClientRect(); 
        requestAnimationFrame(applyGravity);
    }
    requestAnimationFrame(applyGravity);

    let pipeSeperation = 0;
    let pipeGap = 35;
    
    function createPipe() {
        if (gameState != 'play') return; 

        if (pipeSeperation > 115) {
            pipeSeperation = 0
            let pipePos = Math.floor(Math.random() * 43) + 8;
            
            let pipeInv = document.createElement('div');
            pipeInv.className = 'pipe';
            pipeInv.style.backgroundImage = `url('${selectedBlockImage}')`;
            pipeInv.style.top = pipePos - 70 + 'vh'; 
            pipeInv.style.left = '100vw';
            document.body.appendChild(pipeInv);

            let pipe = document.createElement('div');
            pipe.className = 'pipe';
            pipe.style.backgroundImage = `url('${selectedBlockImage}')`;
            pipe.style.top = pipePos + pipeGap + 'vh';
            pipe.style.left = '100vw';
            pipe.increase_score = '1'; 
            document.body.appendChild(pipe);
        }
        pipeSeperation++;
        requestAnimationFrame(createPipe);
    }
    requestAnimationFrame(createPipe);
}