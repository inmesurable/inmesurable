export function transform(input, mode='format', indent=2) {
  const value = JSON.parse(input);
  return JSON.stringify(value, null, mode === 'minify' ? 0 : indent);
}
export function compare(left, right, limit=500) {
  const a=JSON.parse(left), b=JSON.parse(right), changes=[];
  const escape = s => String(s).replace(/~/g,'~0').replace(/\//g,'~1');
  const stack=[['',a,b,true,true]];
  while(stack.length && changes.length<limit){
    const [path,x,y,hasX,hasY]=stack.pop();
    if(!hasX || !hasY){changes.push({path,kind:hasX?'removed':'added',before:x,after:y});continue;}
    if(Object.is(x,y)||x===y)continue;
    if(x!==null && y!==null && typeof x==='object' && typeof y==='object' && Array.isArray(x)===Array.isArray(y)){
      const keys=[...new Set([...Object.keys(x),...Object.keys(y)])];
      for(const k of keys.reverse())stack.push([path+'/'+escape(k),Object.hasOwn(x,k)?x[k]:undefined,Object.hasOwn(y,k)?y[k]:undefined,Object.hasOwn(x,k),Object.hasOwn(y,k)]);
    }else changes.push({path,kind:'changed',before:x,after:y});
  }
  return {changes,truncated:stack.length>0};
}
