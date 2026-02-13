
  var nameTag = document.getElementById('userName');
  var statusTag = document.getElementById('status');
  var btn = document.getElementById('actionBtn');

 
  nameTag.innerText = "Tohir";

 
  btn.onclick = function() {
   
    statusTag.innerText = "В сети";
    
  
    statusTag.style.color = "green";
    
    
    btn.remove();
  };
  