// A반 단원선택 목록: 새 단원은 아래에 [저장소 이름, 버튼 글자] 한 줄만 추가
(function(){
const UNITS=[
["hae-x7k2q","이차방정식<br>이차함수"],
["hae-m3p9d","여러가지<br>방정식·부등식"],
["hae-c5n8r","경우의 수<br>순열·조합"],
];
const nav=document.getElementById("unit");if(!nav)return;
const here=location.pathname.split("/")[1];
const st=document.createElement("style");
st.textContent="#unit{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 10px}#unit b{grid-column:1/-1;font-size:13px;color:var(--sub)}#unit a{display:flex;align-items:center;justify-content:center;min-height:52px;text-align:center;font-size:13px;line-height:1.4;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);text-decoration:none}#unit a[aria-current=page]{background:var(--main);color:var(--bg);font-weight:700}";
document.head.append(st);
nav.innerHTML="<b>📚 단원선택</b>"+UNITS.map(([r,n])=>'<a href="/'+r+'/"'+(r===here?' aria-current="page"':"")+">"+n+"</a>").join("");
})();
