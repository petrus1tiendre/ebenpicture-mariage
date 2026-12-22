try{var t=localStorage.getItem("hm-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}
document.documentElement.dataset.nuit=(document.documentElement.dataset.theme?document.documentElement.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches)?"1":"0";
