let total=0;

function add(){
  let a=document.getElementById("amount").value;
  total=total+Number(a);
  let n=document.getElementById("name").value;
  document.getElementById("list").innerHTML+="<li>"+n+"-"+a+"</li>";
  document.getElementById("total").innerText="Total:"+total;
}
