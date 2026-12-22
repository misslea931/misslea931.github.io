const feed="https://raw.githubusercontent.com/misslea931/misslea931.github.io/refs/heads/journal/entries.json";
const status=document.getElementById("journal-status");
const container=document.getElementById("entries");
const date=new Intl.DateTimeFormat("en",{dateStyle:"long",timeZone:"UTC"});

function node(tag,text,className){
 const element=document.createElement(tag);
 if(text!==undefined)element.textContent=text;
 if(className)element.className=className;
 return element;
}

function article(entry){
 if(typeof entry?.id!=="string"||!entry.id.trim()||!entry.id.isWellFormed()||/[\u0000-\u001f\u007f]/u.test(entry.id)||
    typeof entry.title!=="string"||typeof entry.text!=="string"||!Number.isFinite(Date.parse(entry.createdAt)))throw Error();
 const wrapper=node("article",undefined,"journal-entry");
 wrapper.id="entry-"+encodeURIComponent(entry.id);
 const time=node("time",date.format(new Date(entry.createdAt)),"eyebrow");
 time.dateTime=entry.createdAt;
 const heading=node("h3");
 const link=node("a",entry.title);
 link.href="#"+wrapper.id;
 heading.append(link);
 wrapper.append(time,heading,node("p","By Miss Lea","journal-byline"));
 wrapper.append(node("div",entry.text,"entry-copy"));
 return wrapper;
}

async function load(){
 try{
   const response=await fetch(feed,{credentials:"omit",redirect:"error",cache:"no-cache",signal:AbortSignal.timeout(12000)});
   if(!response.ok)throw Error();
   const data=await response.json();
   if(data?.version!==1||!Array.isArray(data.entries))throw Error();
   container.replaceChildren(...data.entries.map(article));
   status.textContent=data.entries.length?"":"No entries published.";
   if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
 }catch{
   status.textContent="The journal is temporarily unavailable.";
   const retry=node("button","Try again");
   retry.type="button";
   retry.addEventListener("click",load,{once:true});
   status.append(" ",retry);
 }
}
load();
