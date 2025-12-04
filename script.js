const board = document.querySelector('.board');
const blockHeight = 30;
const blockwidth = 30;
const startButton = document.querySelector(".btn-start")
// console.log(board)
let score = 0;
const cols = Math.floor(board.clientWidth / blockwidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let food = {x:Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)}
let blocks = [];
let snake = [{
    x:1,y:3
},{
    x:1,y:4
},{
    x:1,y:5
}]
let direction = 'down';
// for (let i =0 ;i< rows * cols  ;i++){
    
// }

for (let row = 0; row < rows; row++) {
    for(let col = 0; col<cols;col++){
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        // block.innerHTML = `${row}-${col}`;
        blocks[`${row},${col}`] = block;          
    }
}


function render(){
    snake.forEach(segment => {
        blocks[`${segment.x},${segment.y}`].classList.add("fill");
    });
        blocks[`${food.x},${food.y}`].classList.add("food");

}

let clear = setInterval(() => {
    
    let head = null;
    if(direction === "left"){
        head = {x:snake[0].x , y: snake[0].y-1}
    }
    else if (direction === "right"){
        head = {x:snake[0].x , y: snake[0].y+1}
    }
    else if (direction === "down"){
        head = {x:snake[0].x+1 , y: snake[0].y}
    }
    else if (direction === "up"){
        head = {x:snake[0].x-1 , y: snake[0].y}
    }

    if (head.x<0 || head.x>rows || head.y<0 || head.y>=cols ) {
        alert("Game Over");
        alert("please refresh to start again");
        clearInterval(clear);
    }

    if (head.x === food.x && head.y === food.y){
        blocks[`${food.x},${food.y}`].classList.remove("food");
        food = {x:Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)}
        // let newsnake = snake.push({...snake[snake.length-1]})
        snake.unshift(head)
        score++;
        document.querySelector('#score').innerText = score;
    }
    snake.forEach(segment => {
        blocks[`${segment.x},${segment.y}`].classList.remove("fill");
    });

   

    snake.unshift(head);
    snake.pop();
    render()
}, 200);








window.addEventListener('keydown', (elem) => {
    if(elem.key === "ArrowLeft" || elem.key === "a"){
        direction = "left"
    }
    else if (elem.key === "ArrowRight" || elem.key === "d"){
        direction = "right"
    }
    else if (elem.key === "ArrowUp" || elem.key === "w"){
        direction = "up"
    }
    else if (elem.key === "ArrowDown" || elem.key === "s"){
        direction = "down"
    }   
    
})