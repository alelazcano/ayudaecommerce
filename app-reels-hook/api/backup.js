/* Portable backup archive. Media entries are stored without recompression. */
(function(){
 'use strict';
 const encoder=new TextEncoder(),decoder=new TextDecoder();
 const table=Uint32Array.from({length:256},(_,i)=>{
  let c=i;for(let bit=0;bit<8;bit++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);return c>>>0
 });
 async function crc32(blob){
  let crc=0xffffffff;
  for(let offset=0;offset<blob.size;offset+=1024*1024){
   const bytes=new Uint8Array(await blob.slice(offset,offset+1024*1024).arrayBuffer());
   for(const value of bytes)crc=table[(crc^value)&255]^(crc>>>8)
  }
  return (crc^0xffffffff)>>>0
 }
 function header(size){const bytes=new Uint8Array(size),view=new DataView(bytes.buffer);return {bytes,u16:(o,n)=>view.setUint16(o,n,true),u32:(o,n)=>view.setUint32(o,n,true)}}
 async function create(entries,onProgress=()=>{}){
  const parts=[],directory=[];let offset=0,centralSize=0;
  for(const [index,{name,blob}] of entries.entries()){
   if(blob.size>=0xffffffff||offset+blob.size>=0xffffffff)throw new Error('El respaldo supera el límite ZIP de 4 GB.');
   const filename=encoder.encode(name),crc=await crc32(blob),local=header(30),central=header(46);
   local.u32(0,0x04034b50);local.u16(4,20);local.u16(6,0x800);local.u32(14,crc);local.u32(18,blob.size);local.u32(22,blob.size);local.u16(26,filename.length);
   central.u32(0,0x02014b50);central.u16(4,20);central.u16(6,20);central.u16(8,0x800);central.u32(16,crc);central.u32(20,blob.size);central.u32(24,blob.size);central.u16(28,filename.length);central.u32(42,offset);
   parts.push(local.bytes,filename,blob);directory.push(central.bytes,filename);
   offset+=30+filename.length+blob.size;centralSize+=46+filename.length;
   onProgress(index+1,entries.length)
  }
  if(offset+centralSize+22>=0xffffffff)throw new Error('El respaldo supera el límite ZIP de 4 GB.');
  const end=header(22);end.u32(0,0x06054b50);end.u16(8,entries.length);end.u16(10,entries.length);end.u32(12,centralSize);end.u32(16,offset);
  return new Blob([...parts,...directory,end.bytes],{type:'application/zip'})
 }
 async function read(blob,onProgress=()=>{}){
  if(blob.size<22)throw new Error('Respaldo ZIP inválido.');
  const end=new DataView(await blob.slice(-22).arrayBuffer());
  if(end.getUint32(0,true)!==0x06054b50||end.getUint16(20,true)!==0)throw new Error('Seleccioná un ZIP generado por ComienzaHoy.');
  const count=end.getUint16(10,true),centralSize=end.getUint32(12,true),centralOffset=end.getUint32(16,true);
  if(count<1||count>64||centralSize>65536||centralOffset+centralSize!==blob.size-22)throw new Error('Estructura del respaldo inválida.');
  const directory=new DataView(await blob.slice(centralOffset,centralOffset+centralSize).arrayBuffer()),entries=new Map();
  let cursor=0;
  for(let i=0;i<count;i++){
   if(cursor+46>centralSize||directory.getUint32(cursor,true)!==0x02014b50)throw new Error('Entrada ZIP inválida.');
   const flags=directory.getUint16(cursor+8,true),method=directory.getUint16(cursor+10,true),crc=directory.getUint32(cursor+16,true),size=directory.getUint32(cursor+24,true),compressed=directory.getUint32(cursor+20,true);
   const nameLength=directory.getUint16(cursor+28,true),extra=directory.getUint16(cursor+30,true),comment=directory.getUint16(cursor+32,true),offset=directory.getUint32(cursor+42,true);
   if(method!==0||flags!==0x800||size!==compressed||cursor+46+nameLength+extra+comment>centralSize)throw new Error('Formato de respaldo no compatible.');
   const name=decoder.decode(new Uint8Array(directory.buffer,cursor+46,nameLength));
   if(!/^(manifest\.json|media\/[A-Za-z0-9_-]{1,80}\.bin)$/.test(name)||entries.has(name)||offset+30>centralOffset)throw new Error('Nombre de archivo inválido.');
   const local=new DataView(await blob.slice(offset,offset+30).arrayBuffer());
   if(local.getUint32(0,true)!==0x04034b50||local.getUint16(8,true)!==0||local.getUint32(22,true)!==size)throw new Error('Archivo del respaldo inválido.');
   const start=offset+30+local.getUint16(26,true)+local.getUint16(28,true);
   if(start+size>centralOffset)throw new Error('Archivo del respaldo incompleto.');
   const data=blob.slice(start,start+size);
   if(await crc32(data)!==crc)throw new Error('Archivo dañado: '+name);
   entries.set(name,data);cursor+=46+nameLength+extra+comment;onProgress(i+1,count)
  }
  if(cursor!==centralSize||!entries.has('manifest.json'))throw new Error('Falta el manifiesto del respaldo.');
  return entries
 }
 window.ComienzaHoyBackup=Object.freeze({create,read})
})();
