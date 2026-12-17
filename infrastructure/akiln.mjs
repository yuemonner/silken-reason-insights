// Fixed-origin adapter for akiln.silkenreason.com. All web content ships via GitHub Pages.
const base = 'https://www.silkenreason.com/akiln/'
export default {
  async fetch(request) {
    if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405})
    const {pathname,searchParams}=new URL(request.url)
    if (!/^\/(?:[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*(?:\/[A-Za-z0-9_.-]+)*)?$/.test(pathname) || pathname.includes('..')) return new Response(null,{status:404})
    const target=new URL(pathname.slice(1),base)
    const v=searchParams.get('v')
    if(v && /^[\w.-]{1,32}$/.test(v))target.searchParams.set('v',v)
    try{
      const response=await fetch(target.href,{method:request.method,redirect:'manual'})
      if(response.status===404) return new Response(null,{status:404})
      if(response.ok){
        const headers=new Headers()
        headers.set('content-type',response.headers.get('content-type')||'application/octet-stream')
        headers.set('cache-control','public, max-age=60, must-revalidate')
        headers.set('x-content-type-options','nosniff')
        return new Response(response.body,{status:response.status,headers})
      }
    }catch{}
    return Response.redirect(target.href,302)
  }
}
