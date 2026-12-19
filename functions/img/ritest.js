const B="UklGRjgAAABXRUJQVlA4ICwAAACwAQCdASoIAAgAAUAmJaACdLoABDAAAP7rjl67xaUa/+5AP+yAf9kA/fuAAA==";
export function onRequest(){const s=atob(B);const a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Response(a,{headers:{"Content-Type":"image/webp","Cache-Control":"public, max-age=31536000, immutable"}});}
