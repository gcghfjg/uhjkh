addEventListener(
  "fetch",event => {
     let url=new URL(event.request.url);
     url.hostname="shuttle-0624.kjqbwga.eu.org";
     let request=new Request(url,event.request);
     event. respondWith(
       fetch(request)
     )
  }
)