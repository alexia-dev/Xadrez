import {Chess} from 'chess.js';
const chess=new Chess(), symbols={wk:'♔',wq:'♕',wr:'♖',wb:'♗',wn:'♘',wp:'♙',bk:'♚',bq:'♛',br:'♜',bb:'♝',bn:'♞',bp:'♟'};
let selected=null,mode='cpu';
const root=document.querySelector('#game'),status=document.querySelector('#status');
const text=()=>chess.isCheckmate()?'Xeque-mate! '+(chess.turn()==='w'?'Pretas':'Brancas')+' vencem.':chess.isDraw()?'Empate.':(chess.turn()==='w'?'Brancas':'Pretas')+(chess.isCheck()?' em xeque.':' jogam.');
function render(){
 root.replaceChildren();status.textContent=text();const grid=document.createElement('div');grid.className='grid';
 const targets=selected?chess.moves({square:selected,verbose:true}).map(m=>m.to):[];
 for(const row of chess.board()) for(const [i,p] of row.entries()){const rank=8-Math.floor(grid.children.length/8),sq='abcdefgh'[i]+rank;
 const b=document.createElement('button');b.className='cell '+((i+rank)%2?'light':'dark')+(selected===sq?' selected':'')+(targets.includes(sq)?' target':'');
 b.textContent=p?symbols[p.color+p.type]:'·';b.setAttribute('aria-label',sq+' '+(p?symbols[p.color+p.type]:'vazia'));b.onclick=()=>tap(sq);grid.append(b);}
 root.append(grid); const history=document.createElement('p');history.textContent='Jogadas: '+chess.history().join(' ');root.append(history);
}
function tap(sq){if(chess.isGameOver()||(mode==='cpu'&&chess.turn()==='b'))return;const p=chess.get(sq);
 if(p?.color===chess.turn()){selected=sq;render();return}if(!selected)return;
 const moves=chess.moves({square:selected,verbose:true}).filter(m=>m.to===sq);if(!moves.length){selected=null;render();return}
 let move=moves[0];if(moves.some(m=>m.promotion)){const choice=prompt('Promoção: q dama, r torre, b bispo, n cavalo','q');move=moves.find(m=>m.promotion===choice)||moves.find(m=>m.promotion==='q')}
 chess.move(move);selected=null;render();cpu();}
function cpu(){if(mode!=='cpu'||chess.turn()!=='b'||chess.isGameOver())return;const moves=chess.moves({verbose:true});const captures=moves.filter(m=>m.captured);const pool=captures.length?captures:moves;if(pool.length)chess.move(pool[Math.floor(Math.random()*pool.length)]);render();}
document.querySelector('#reset').onclick=()=>{chess.reset();selected=null;render()};
document.querySelector('#mode').textContent='Modo: computador';
document.querySelector('#mode').onclick=()=>{mode=mode==='cpu'?'duo':'cpu';document.querySelector('#mode').textContent='Modo: '+(mode==='cpu'?'computador':'2 jogadores');chess.reset();selected=null;render()};
document.querySelector('#undo').onclick=()=>{chess.undo();if(mode==='cpu'&&chess.turn()==='b')chess.undo();selected=null;render()};render();
