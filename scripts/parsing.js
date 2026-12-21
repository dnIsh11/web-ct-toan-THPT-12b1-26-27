function parseImg(inner){
    const m = inner.match(/"([^"]*)"\s*\s*(left|center|right)\s*\s*&n([^\r\n]*)/i);
    if (m === null) {console.error("ảnh không hợp lệ"); return ""}
    return {type:"img",src:".."+m[1],align:m[2],name:m[3].trim()};
}

function parseParts(text,lv){
    if (text === undefined) return "";
    const Regex = new RegExp(`@lv${lv}\\s*([^\\r\\n]*)([\\s\\S]*?)@/lv${lv}|{p}([\\s\\S]*?)&e|{img}([^\\r\\n]*)`,'g');
    const content = text;
    const list = [];
    let im;
    while ((im = Regex.exec(content)) !== null){
        if (im[1] !== undefined){
            list.push({type:"section",level:lv,name:im[1],data:parseParts(im[2],lv+1),id:globalindex});
            globalindex++;
        } else {
            if (im[3] !== undefined) list.push({type:"text",data:im[3]});
            if (im[4] !== undefined) list.push(parseImg(im[4]));
        }        
    }
    return list;
}

let globalindex;
export function parseDocument(text) {
    globalindex = 0
    return parseParts(text,1);
}