#  index.html
AI STORY - AI yordamida hikoyalarni multfilm videoga aylantirish
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AI STORY</title>
<style>
*{box-sizing:border-box}
body{
margin:0;
font-family:Arial,sans-serif;
background:#10101c;
color:white;
padding:20px;
}
.container{max-width:600px;margin:auto}
h1{text-align:center;color:#a78bfa;font-size:36px}
.subtitle{text-align:center;color:#aaa}
.card{
background:#202033;
padding:20px;
border-radius:18px;
margin-top:25px;
}
textarea{
width:100%;
height:140px;
padding:15px;
border-radius:12px;
background:#151522;
color:white;
border:1px solid #555;
font-size:16px;
}
button{
width:100%;
padding:15px;
margin-top:15px;
border:0;
border-radius:12px;
background:#8b5cf6;
color:white;
font-size:17px;
font-weight:bold;
}
button:active{opacity:.8}
#result{margin-top:20px;line-height:1.7}
</style>
</head>
<body>
<div class="container">
<h1>✨ AI STORY</h1>
<p class="subtitle">Sun'iy intellekt yordamida hikoyalar yarating</p>

<div class="card">
<h2>📖 Hikoya yaratish</h2>
<textarea id="idea" placeholder="Qanday hikoya yaratmoqchisiz?"></textarea>
<button onclick="createStory()">Hikoya yaratish</button>
<div id="result"></div>
</div>
</div>

<script>
function createStory(){
const idea=document.getElementById("idea").value.trim();
const result=document.getElementById("result");

if(!idea){
result.innerText="Avval hikoya mavzusini yozing!";
return;
}

result.innerHTML="<b>Hikoya mavzusi:</b><br>"+idea+
"<br><br>Keyingi bosqichda AI yordamida to‘liq hikoya yaratish va videoga aylantirish funksiyasini ulaymiz.";
}
</script>
</body>
</html>