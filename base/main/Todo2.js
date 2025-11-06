let state=0;
let state2=0;
function update(){
  let valueof="";
  let index=document.querySelector("#indexno").value;
  let completed=document.querySelector("#check1");
  let pending=document.querySelector("#check2");
  let remove=document.querySelector("#check3");
  if(completed.checked){
    valueof=completed.value;
  }
  else if(pending.checked){
    valueof=pending.value;
  }
  else{
    valueof=remove.checked;
  }
  let conttodo=JSON.parse(localStorage.getItem("Todo"));
  conttodo.forEach(element => {
     if(element.index==index){
       if(`${valueof}`=='check1'){
         element.status='';
         element.status="completed";
       }
       else if(`${valueof}`=='check2'){
         element.status='';
         element.status="pending";
         main();
       }
       else{
        conttodo.splice(index-1,index-1);
       }
     }
  });
  localStorage.setItem("Todo",JSON.stringify(conttodo));
  main();
}

function showdrop(){
  if(state==0){
    let cont=document.querySelector(".filtercont");
    cont.style.cssText="visibility:visible; animation: drop .3s linear forwards;";
    state=1;
  }
  else{
    let cont=document.querySelector(".filtercont");
    let inputfilter=document.querySelector(".inputfilter");
    inputfilter.style.visibility="hidden";
    cont.style.cssText="visibility:hidden;";
    state=0;
  }
}
let filteritem=document.querySelectorAll(".filter1");
let newitem=Array.from(filteritem);
newitem.forEach(item=>{
   item.addEventListener("click",()=>{
    if(item==newitem[0]){
      let inputfilter=document.querySelector(".inputfilter");
      inputfilter.style.cssText="visibility:visible; height:6rem;";
      inputfilter.innerHTML=`<div class="contentinputfilter">
              <label for="dateinputfilter" id="dateflabel">Enter Date:</label>
              <input type="date" id="dateinputfilter" required>
            </div>
            <button class="filterbydate" onclick="filtermydata()">Filter</button>`;
    }
    else{
      let inputfilter=document.querySelector(".inputfilter");
      inputfilter.style.cssText="visibility:visible; height:10rem; top:115px;";
      inputfilter.innerHTML=`<div class="contentinputfilter">
              <label for="dateinputfilter" id="dateflabel">Enter Start Date:</label>
              <input type="date" id="dateinputfilter">
            </div>
            <div class="contentinputfilter">
              <label for="dateinputfilter" id="dateflabel">Enter End Date:</label>
              <input type="date" id="dateinputfilter">
            </div>
            <button class="sortbydate">Sort</button>`;
    }
   });  
})
function filtermydata(){
    if(state2==0){
      let filterdate=document.querySelector("#dateinputfilter").value;
      let data=JSON.parse(localStorage.getItem("Todo"));
      let tasks=document.querySelector(".tasks");
      let html="";
      if(data){
       data.forEach(item=>{
          if(filterdate==item.date){
             html+=`<div class="item">
             <div class="index">${item.index}</div>
             <div class="work">${item.task}</div>
             <div class="date">${item.date}</div>
           </div>`;
          }
       })
      }
      tasks.innerHTML=html;
      state2=1;
      let filterbut=document.querySelector(".filterbydate");
      filterbut.textContent="Remove Filter";
      filterbut.style.backgroundColor="red";
    }
    else if(state2==1){
      main();
      state2=0;
      let filterbut=document.querySelector(".filterbydate");
      filterbut.textContent="Filter";
      filterbut.style.backgroundColor="rgb(51, 51, 220)";
    }
}
