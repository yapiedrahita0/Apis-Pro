document.querySelectorAll(".nav-btn").forEach(btn=>{
    btn.addEventListener("click",()=>{
        document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
        document.getElementById(btn.dataset.section)?.classList.add("active");
    });
});

document.getElementById("btnExportar").addEventListener("click",()=>{
    const data = {
        galeria: localStorage.getItem("galeria"),
        clima: localStorage.getItem("clima"),
        pokemon: localStorage.getItem("pokemon")
    };

    const blob = new Blob([JSON.stringify(data,null,2)],{type:"text/plain"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download="datos.txt";
    link.click();
});