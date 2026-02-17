document.addEventListener('DOMContentLoaded', async function(){
    const url='https://jsonplaceholder.typicode.com/users';
    if (localStorage.getItem('toggle')==1){
        document.body.classList.add('light');
        document.querySelector('button').innerText='🌙';
    }else{
        document.body.classList.remove('light');
        document.querySelector('button').innerText='☀️';
    }
    
    try {
        const response=await fetch(url);
        if (!response.ok) {
            throw new Error("Server Error: " + response.status);
        };
        const data=await response.json();
        console.log(data);

        data.forEach((ele)=>{
            let card=document.createElement('div')
            card.classList.add('card');
            card.classList.add('col');
            card.style.cssText='width: 22rem;'
            card.innerHTML=`<div class="card-body"><h5 class="card-title">👤<span class="name">${ele.name}</span</h5><hr><p class="card-text"> <b>Email -</b> <span class="mail">${ele.email}</span></p><p class="card-text"> <b>Phone -</b> <span class="Phone">${ele.phone}</span></p></div>`

            document.getElementById('outerCard').appendChild(card)
        });
        
    } catch(error){
        console.error('error-');
    }

    const searchInput = document.getElementById("searchInput");
    const items = document.querySelectorAll(".name");

    searchInput.addEventListener("keyup", function () {
    const searchValue = searchInput.value.toLowerCase();
    if (searchInput===''){
        
    }
    console.log(searchValue,items)

    items.forEach((item) => {
    const text = item.textContent.toLowerCase();

    if (text.includes(searchValue)) {
        item.parentElement.parentElement.parentElement.style.display = "block";
    } else if (searchValue !=""){
        item.parentElement.parentElement.parentElement.style.display = "none";
    }
  });
});
})

function them(){
    document.body.classList.toggle('light');
    if (document.body.classList.contains('light')) {
        document.querySelector('button').innerText='🌙';
        localStorage.setItem('toggle', 1)
    } else {
        document.querySelector('button').innerText='☀️';
        localStorage.setItem('toggle', 0)
    }
    console.log('in')
}




