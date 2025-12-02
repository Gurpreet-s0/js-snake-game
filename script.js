const board = document.querySelector('.board');
const blockHeight = 80;
const blockwidth = 80;
// console.log(board)

const cols = Math.floor(board.clientWidth / blockwidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let blocks = [];
// for (let i =0 ;i< rows * cols  ;i++){
    
// }

for (let row = 0; row < rows; row++) {
    for(let col = 0; col<cols;col++){
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        block.innerHTML = `${row}, ${col}`;
        blocks[`${row}-${col}`] = block;
        
    }
}
