let inp=document.getElementById('inp');
let btn=document.getElementById('btn');
let boxs=document.querySelectorAll('.box');
let drag=null;

btn.onclick=function(){
    if(inp.value!=''){
        boxs[0].innerHTML +=`
        <p class='item' draggable='true'>${inp.value}</p>
        `;
        inp.value='';
    }
    DragItem();
}

function DragItem(){
    let items=document.querySelectorAll('.item');
    items.forEach(item =>{
        item.addEventListener('dragstart',function(){
            item.style.opacity='0.5';
            drag=item;
        })
        item.addEventListener('dragend',function(){
            item.style.opacity='1';
            drag=null;
        })
    })

        boxs.forEach(box=>{
            box.addEventListener('dragover',function(e){
                e.preventDefault();
                 box.style.background='rgb(181, 84, 100)';
                 this.style.color='white';
            })
            box.addEventListener('dragleave',function(){
                box.style.background='white';
                this.style.color='black';
            })
            box.addEventListener('drop',function(){
                box.append(drag);
                box.style.background='white';
                this.style.color='black';
            })
        
        })

    }
