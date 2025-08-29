let button = document.querySelectorAll('.play');
let sign = true;


let board = [
    [3, 4, 5],
    [8, 7, 6],
    [9, 0, 'q']
];






button.forEach((play, i) => {
    play.addEventListener("click" , ()=> {
         

        
        if(sign){

            
            console.log("X")
            play.innerHTML = `<img src="X.png" class="chance">`

            
            sign = false

            if(i<3){
                board[0][i] = '1'
            }else if(i>=3&&i<6){
                board[1][i-3]='1'
            }else if(i>=6&&i<9){
                board[2][i-6]='1'
            }
            
        } else {
            console.log("O")
            play.innerHTML = `<img src="O.png" class="chance">`
            if(i<3){
                board[0][i] = '2'
            }else if(i>=3&&i<6){
                board[1][i-3]='2'
            }else if(i>=6&&i<9){
                board[2][i-6]='2'
            }
            sign = true
        }
        for(let i =0; i<board.length; i++){
            if(board[i][0]==board[i][1]&&board[i][1]==board[i][2]){
                console.log('win')
                if(board[0][0]==board[0][1]&&board[0][1]==board[0][2]){
                     let win = document.querySelector('.Win')
                win.classList.add('win-4')
                win.classList.remove('Win')
                }
                if(board[1][0]==board[1][1]&&board[1][1]==board[1][2]){
                     let win = document.querySelector('.Win')
                win.classList.add('win-3')
                win.classList.remove('Win')
                }
                if(board[2][0]==board[2][1]&&board[2][1]==board[2][2]){
                     let win = document.querySelector('.Win')
                win.classList.add('win-5')
                win.classList.remove('Win')
                }
                for(i of button){
                    i.disabled = true
                }
                break;
            } 
            if(board[0][i]==board[1][i]&&board[1][i]==board[2][i]){
                console.log('win')
                if(board[0][0]==board[1][0]&&board[1][0]==board[2][0]){
                     let win = document.querySelector('.Win')
                win.classList.add('win-8')
                win.classList.remove('Win')
                }
                if(board[0][1]==board[1][1]&&board[1][1]==board[2][1]){
                     let win = document.querySelector('.Win')
                win.classList.add('win-6')
                win.classList.remove('Win')
                }
                if(board[0][2]==board[1][2]&&board[1][2]==board[2][2]){
                     let win = document.querySelector('.Win')
                win.classList.add('win-7')
                win.classList.remove('Win')
                }
                for(i of button){
                    i.disabled = true
                }
                break;
            }
            if(board[0][0]==board[1][1]&&board[1][1]==board[2][2]){
                console.log('win')
                 let win = document.querySelector('.Win')
                win.classList.add('win-1')
                win.classList.remove('Win')
                for(i of button){
                    i.disabled = true
                }
                break;
            }
            if(board[0][2]==board[1][1]&&board[1][1]==board[2][0]){
                console.log('win')
                let win = document.querySelector('.Win')
                win.classList.add('win-2')
                win.classList.remove('Win')
                for(i of button){
                    i.disabled = true
                
                }
                break;
            }

            
        
    play.disabled = true  
    }
})
})




let res = document.querySelector('.reset');
res.addEventListener('click', ()=>{
    
    console.log('hi')
    button.forEach( (play )=>{
        play.disabled = false
        play.innerHTML = '';
        board = [
    [3, 4, 5],
    [8, 7, 6],
    [9, 0, 'q']
];

        document.getElementById("cross").classList = ["Win"];
    } )

})





