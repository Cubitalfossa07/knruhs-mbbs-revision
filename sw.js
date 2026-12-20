const cache='knruhs-v1', files=["./", "./bank.html", "./knruhs-anatomy-question-papers.html", "./knruhs-physiology-question-papers.html", "./knruhs-biochemistry-question-papers.html", "./index.html", "./Firstyrquestionpapers.Vishalnayak.html", "./app.js", "./data.js", "./style.css", "./icon.png", "./app.webmanifest"]
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))})
