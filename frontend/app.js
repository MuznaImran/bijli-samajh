const $ = (id) => document.getElementById(id);
const language = $("language");

const UI = {
 ur:{dir:"rtl",tagline:"ہر زبان میں، ہر گھر کے لیے",eyebrow:"سادہ، آسان، آپ کی زبان میں",heading:"اپنا بجلی کا بل سمجھیں",subheading:"اپنی زبان منتخب کریں، بل کی معلومات درج کریں، اور آسان وضاحت حاصل کریں۔",languageLabel:"اپنی زبان منتخب کریں",languageNote:"نوٹ: پنجابی کا یہ ابتدائی ورژن گُرمکھی رسم الخط میں ہے۔ شاہ مکھی کی جانچ آئندہ مرحلے میں ہوگی۔",formEyebrow:"بل کی معلومات",formTitle:"اپنے بل کی تفصیل درج کریں",sample:"نمونہ بل بھریں",current:"اس ماہ کے یونٹس",previous:"پچھلے ماہ کے یونٹس",amount:"کل بل (روپے)",due:"آخری تاریخ (اختیاری)",submit:"میرا بل سمجھائیں",clear:"صاف کریں",privacy:"آپ کی بل کی معلومات اسی ڈیوائس پر رہتی ہیں۔ انہیں محفوظ کرنے یا شیئر کرنے کی ضرورت نہیں۔",resultEyebrow:"آپ کا نتیجہ",resultTitle:"بل کی آسان وضاحت",units:"اس ماہ کے یونٹس",total:"کل رقم",change:"استعمال میں تبدیلی",speak:"🔊 وضاحت سنیں",copy:"کاپی کریں",disclaimer:"یہ معلوماتی وضاحت ہے، سرکاری بل یا ٹیرف کی تصدیق نہیں۔",limitTitle:"اہم بات",limit:"یہ ڈیمو بل کی درج کردہ معلومات سمجھاتا ہے۔ یہ بل کی درستگی، بجلی چوری، غلط میٹر ریڈنگ یا سرکاری ٹیرف کی تصدیق نہیں کرتا.",offline:"آف لائن قواعد",ai:"AI وضاحت",error:"براہ کرم درست اور صفر یا اس سے بڑی قدریں درج کریں۔",copied:"وضاحت کاپی ہوگئی۔",noSpeech:"اس ڈیوائس پر آواز کی سہولت دستیاب نہیں۔"},
 ps:{dir:"rtl",tagline:"په هره ژبه، د هر کور لپاره",eyebrow:"ساده او ستاسو په ژبه",heading:"خپل د برېښنا بل درک کړئ",subheading:"خپله ژبه وټاکئ، د بل معلومات ولیکئ او ساده تشریح ترلاسه کړئ.",languageLabel:"خپله ژبه وټاکئ",languageNote:"د ژباړو دا لومړنۍ بڼه باید د پښتو ویونکو له خوا وکتل شي.",formEyebrow:"د بل معلومات",formTitle:"د خپل بل معلومات ولیکئ",sample:"نمونوي بل ډک کړئ",current:"د دې میاشتې یونټونه",previous:"د تېرې میاشتې یونټونه",amount:"د بل ټوله اندازه (روپۍ)",due:"وروستۍ نېټه (اختیاري)",submit:"زما بل تشریح کړئ",clear:"پاک کړئ",privacy:"ستاسو معلومات په همدې وسیله کې پاتې کېږي.",resultEyebrow:"ستاسو پایله",resultTitle:"د بل ساده تشریح",units:"د دې میاشتې یونټونه",total:"ټوله اندازه",change:"د استعمال بدلون",speak:"🔊 تشریح واورئ",copy:"کاپي",disclaimer:"دا معلوماتي تشریح ده، رسمي بل یا تعرفه نه تاییدوي.",limitTitle:"مهمه خبره",limit:"دا وسیله یوازې داخل شوي معلومات تشریح کوي؛ د بل یا رسمي تعرفې تصدیق نه کوي.",offline:"آف لاین قواعد",ai:"د AI تشریح",error:"مهرباني وکړئ سمې او له صفر څخه لوړې یا برابرې شمېرې ولیکئ.",copied:"تشریح کاپي شوه.",noSpeech:"په دې وسیله کې د غږ اسانتیا نشته."},
 pa:{dir:"ltr",tagline:"ਹਰ ਭਾਸ਼ਾ ਵਿੱਚ, ਹਰ ਘਰ ਲਈ",eyebrow:"ਸੌਖਾ ਅਤੇ ਤੁਹਾਡੀ ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ",heading:"ਆਪਣਾ ਬਿਜਲੀ ਦਾ ਬਿੱਲ ਸਮਝੋ",subheading:"ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ, ਬਿੱਲ ਦੀ ਜਾਣਕਾਰੀ ਭਰੋ ਅਤੇ ਸੌਖੀ ਵਿਆਖਿਆ ਲਵੋ।",languageLabel:"ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ",languageNote:"ਇਹ ਸ਼ੁਰੂਆਤੀ ਪੰਜਾਬੀ ਅਨੁਵਾਦ ਹੈ; ਮੂਲ ਬੋਲਣ ਵਾਲਿਆਂ ਤੋਂ ਜਾਂਚ ਲੋੜੀਂਦੀ ਹੈ।",formEyebrow:"ਬਿੱਲ ਦੀ ਜਾਣਕਾਰੀ",formTitle:"ਬਿੱਲ ਦੇ ਵੇਰਵੇ ਭਰੋ",sample:"ਨਮੂਨਾ ਬਿੱਲ ਭਰੋ",current:"ਇਸ ਮਹੀਨੇ ਦੇ ਯੂਨਿਟ",previous:"ਪਿਛਲੇ ਮਹੀਨੇ ਦੇ ਯੂਨਿਟ",amount:"ਕੁੱਲ ਬਿੱਲ (ਰੁਪਏ)",due:"ਆਖ਼ਰੀ ਤਾਰੀਖ (ਵਿਕਲਪਿਕ)",submit:"ਮੇਰਾ ਬਿੱਲ ਸਮਝਾਓ",clear:"ਸਾਫ਼ ਕਰੋ",privacy:"ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਇਸੇ ਡਿਵਾਈਸ ਉੱਤੇ ਰਹਿੰਦੀ ਹੈ।",resultEyebrow:"ਤੁਹਾਡਾ ਨਤੀਜਾ",resultTitle:"ਬਿੱਲ ਦੀ ਸੌਖੀ ਵਿਆਖਿਆ",units:"ਇਸ ਮਹੀਨੇ ਦੇ ਯੂਨਿਟ",total:"ਕੁੱਲ ਰਕਮ",change:"ਵਰਤੋਂ ਵਿੱਚ ਤਬਦੀਲੀ",speak:"🔊 ਵਿਆਖਿਆ ਸੁਣੋ",copy:"ਕਾਪੀ ਕਰੋ",disclaimer:"ਇਹ ਜਾਣਕਾਰੀ ਲਈ ਹੈ; ਸਰਕਾਰੀ ਬਿੱਲ ਜਾਂ ਟੈਰਿਫ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ।",limitTitle:"ਜ਼ਰੂਰੀ ਗੱਲ",limit:"ਇਹ ਸਿਰਫ਼ ਦਰਜ ਕੀਤੀ ਜਾਣਕਾਰੀ ਸਮਝਾਉਂਦਾ ਹੈ, ਬਿੱਲ ਦੀ ਸਹੀਤਾ ਜਾਂ ਸਰਕਾਰੀ ਟੈਰਿਫ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕਰਦਾ।",offline:"ਆਫ਼ਲਾਈਨ ਨਿਯਮ",ai:"AI ਵਿਆਖਿਆ",error:"ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ, ਸਿਫ਼ਰ ਜਾਂ ਇਸ ਤੋਂ ਵੱਧ ਅੰਕ ਭਰੋ।",copied:"ਵਿਆਖਿਆ ਕਾਪੀ ਹੋ ਗਈ।",noSpeech:"ਇਸ ਡਿਵਾਈਸ ਉੱਤੇ ਆਵਾਜ਼ ਦੀ ਸਹੂਲਤ ਉਪਲਬਧ ਨਹੀਂ।"},
 sd:{dir:"rtl",tagline:"هر ٻوليءَ ۾، هر گهر لاءِ",eyebrow:"سولو ۽ توهان جي ٻوليءَ ۾",heading:"پنهنجو بجلي جو بل سمجهو",subheading:"پنهنجي ٻولي چونڊيو، بل جا تفصيل داخل ڪريو ۽ آسان وضاحت حاصل ڪريو.",languageLabel:"پنهنجي ٻولي چونڊيو",languageNote:"هي شروعاتي سنڌي ترجمو آهي؛ سنڌي ڳالهائيندڙن کان جاچ ضروري آهي.",formEyebrow:"بل جا تفصيل",formTitle:"پنهنجي بل جا تفصيل داخل ڪريو",sample:"نموني وارو بل ڀريو",current:"هن مهيني جا يونٽ",previous:"گذريل مهيني جا يونٽ",amount:"ڪل بل (رپيا)",due:"آخري تاريخ (اختياري)",submit:"منهنجو بل سمجهايو",clear:"صاف ڪريو",privacy:"توهان جي معلومات هن ئي ڊوائيس تي رهي ٿي.",resultEyebrow:"توهان جو نتيجو",resultTitle:"بل جي آسان وضاحت",units:"هن مهيني جا يونٽ",total:"ڪل رقم",change:"استعمال ۾ تبديلي",speak:"🔊 وضاحت ٻڌو",copy:"ڪاپي ڪريو",disclaimer:"هي معلوماتي وضاحت آهي، سرڪاري بل يا ٽيرف جي تصديق ناهي.",limitTitle:"اهم ڳالهه",limit:"هي اوزار صرف داخل ڪيل معلومات سمجهائي ٿو؛ بل يا سرڪاري ٽيرف جي تصديق نٿو ڪري.",offline:"آف لائن قاعدا",ai:"AI وضاحت",error:"مهرباني ڪري صحيح ۽ صفر يا ان کان وڌيڪ انگ داخل ڪريو.",copied:"وضاحت ڪاپي ٿي وئي.",noSpeech:"هن ڊوائيس تي آواز جي سهولت موجود ناهي."},
 "ur-Latn":{dir:"ltr",tagline:"Har zubaan mein, har ghar ke liye",eyebrow:"Asaan, aap ki apni zubaan mein",heading:"Apna bijli ka bill samjhein",subheading:"Apni zubaan chunein, bill ki maloomat likhein aur asaan wazahat hasil karein.",languageLabel:"Apni zubaan chunein",languageNote:"Yeh ibtidai Roman Urdu tarjuma hai.",formEyebrow:"Bill ki maloomat",formTitle:"Apne bill ki tafseel darj karein",sample:"Sample bill bharein",current:"Is mahine ke units",previous:"Pichlay mahine ke units",amount:"Kul bill (rupay)",due:"Aakhri tareekh (ikhtiyari)",submit:"Mera bill samjhayen",clear:"Saaf karein",privacy:"Aap ki maloomat isi device par rehti hai.",resultEyebrow:"Aap ka natija",resultTitle:"Bill ki asaan wazahat",units:"Is mahine ke units",total:"Kul raqam",change:"Istemal mein tabdeeli",speak:"🔊 Wazahat sunein",copy:"Copy karein",disclaimer:"Yeh maloomati wazahat hai; sarkari bill ya tariff ki tasdeeq nahin.",limitTitle:"Aham baat",limit:"Yeh tool sirf darj shuda maloomat samjhata hai, bill ya sarkari tariff ki tasdeeq nahin karta.",offline:"Offline rules",ai:"AI wazahat",error:"Barah-e-karam durust aur zero ya is se zyada numbers darj karein.",copied:"Wazahat copy ho gayi.",noSpeech:"Is device par awaaz ki sahulat dastiyab nahin."}
};

function setText(id, value){ const el=$(id); if(el) el.textContent=value; }
function applyLanguage(code){
  const t=UI[code]||UI.ur;
  document.documentElement.lang=code;
  document.documentElement.dir=t.dir;
  const map={tagline:"tagline",eyebrow:"eyebrow",heading:"heading",subheading:"subheading","language-label":"languageLabel","language-note":"languageNote","form-eyebrow":"formEyebrow","form-title":"formTitle","sample-button":"sample","current-label":"current","previous-label":"previous","amount-label":"amount","due-label":"due","explain-button":"submit","clear-button":"clear","privacy-note":"privacy","result-eyebrow":"resultEyebrow","result-title":"resultTitle","stat-units-label":"units","stat-amount-label":"total","stat-change-label":"change","speak-button":"speak","copy-button":"copy","result-disclaimer":"disclaimer","known-limit-title":"limitTitle","known-limit":"limit"};
  Object.entries(map).forEach(([id,key])=>setText(id,t[key]));
  return t;
}
let currentLanguage="ur";
language.addEventListener("change",()=>{currentLanguage=language.value;applyLanguage(currentLanguage);});
applyLanguage(currentLanguage);

function readBill(){
  return {current_units:Number($("current-units").value),previous_units:Number($("previous-units").value),total_amount:Number($("total-amount").value),due_date:$("due-date").value};
}
function calculate(b){
  for(const k of ["current_units","previous_units","total_amount"]){
    if(!Number.isFinite(b[k])||b[k]<0) throw new Error("Invalid numeric input");
  }
  if(b.current_units>1000000||b.previous_units>1000000||b.total_amount>100000000) throw new Error("Value exceeds supported range");
  const delta=b.current_units-b.previous_units;
  return {...b,unit_change:delta,percentage_change:b.previous_units?Math.round(delta/b.previous_units*1000)/10:null,usage_direction:delta>0?"increased":delta<0?"decreased":"unchanged"};
}
const number=(n)=>new Intl.NumberFormat(undefined,{maximumFractionDigits:2}).format(n);
function localExplain(d,lang){
  const current=number(d.current_units), previous=number(d.previous_units), amount=number(d.total_amount), change=number(Math.abs(d.unit_change));
  const lines={
   ur:[`آپ کے بل کی آسان وضاحت`,`اس مہینے آپ نے ${current} یونٹ استعمال کیے۔`,`پچھلے مہینے آپ نے ${previous} یونٹ استعمال کیے تھے۔`,d.unit_change>0?`استعمال میں ${change} یونٹ اضافہ ہوا ہے۔`:d.unit_change<0?`استعمال میں ${change} یونٹ کمی ہوئی ہے۔`:"استعمال پچھلے مہینے جتنا ہی رہا۔",`بل کی کل رقم ${amount} روپے ہے۔`,d.due_date?`بل جمع کرانے کی آخری تاریخ ${d.due_date} ہے۔`:"بل کی آخری تاریخ درج نہیں کی گئی۔","یہ وضاحت آپ کے درج کردہ نمبروں پر مبنی ہے، سرکاری ٹیرف یا بل کی تصدیق نہیں۔"],
   ps:[`ستاسو د برېښنا د بل ساده تشریح`,`تاسو پدې میاشت کې ${current} یونټه برېښنا کارولې ده.`,`تېره میاشت مو ${previous} یونټه کارولې وه.`,d.unit_change>0?`ستاسو استعمال ${change} یونټه زیات شوی دی.`:d.unit_change<0?`ستاسو استعمال ${change} یونټه کم شوی دی.`:"ستاسو استعمال د تېرې میاشتې په شان دی.",`ستاسو د بل ټوله اندازه ${amount} روپۍ ده.`,d.due_date?`د پیسو ورکولو وروستۍ نېټه ${d.due_date} ده.`:"د پیسو ورکولو وروستۍ نېټه نه ده ورکړل شوې.","دا تشریح ستاسو د ورکړل شوو شمېرو پر بنسټ ده؛ رسمي تعرفه نه تاییدوي."],
   pa:[`ਤੁਹਾਡੇ ਬਿਜਲੀ ਦੇ ਬਿੱਲ ਦੀ ਸੌਖੀ ਸਮਝ`,`ਇਸ ਮਹੀਨੇ ਤੁਸੀਂ ${current} ਯੂਨਿਟ ਬਿਜਲੀ ਵਰਤੀ।`,`ਪਿਛਲੇ ਮਹੀਨੇ ਤੁਸੀਂ ${previous} ਯੂਨਿਟ ਵਰਤੇ ਸਨ।`,d.unit_change>0?`ਤੁਹਾਡੀ ਵਰਤੋਂ ${change} ਯੂਨਿਟ ਵਧੀ ਹੈ।`:d.unit_change<0?`ਤੁਹਾਡੀ ਵਰਤੋਂ ${change} ਯੂਨਿਟ ਘਟੀ ਹੈ।`:"ਵਰਤੋਂ ਪਿਛਲੇ ਮਹੀਨੇ ਜਿੰਨੀ ਹੀ ਰਹੀ।",`ਤੁਹਾਡੇ ਬਿੱਲ ਦੀ ਕੁੱਲ ਰਕਮ ${amount} ਰੁਪਏ ਹੈ।`,d.due_date?`ਬਿੱਲ ਭਰਨ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ ${d.due_date} ਹੈ।`:"ਬਿੱਲ ਭਰਨ ਦੀ ਆਖ਼ਰੀ ਤਾਰੀਖ ਨਹੀਂ ਦਿੱਤੀ ਗਈ।","ਇਹ ਤੁਹਾਡੇ ਦਰਜ ਕੀਤੇ ਅੰਕਾਂ 'ਤੇ ਆਧਾਰਿਤ ਹੈ; ਸਰਕਾਰੀ ਟੈਰਿਫ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ।"],
   sd:[`توهان جي بجلي جي بل جي آسان وضاحت`,`هن مهيني توهان ${current} يونٽ بجلي استعمال ڪئي.`,`گذريل مهيني توهان ${previous} يونٽ استعمال ڪيا هئا.`,d.unit_change>0?`توهان جو استعمال ${change} يونٽ وڌيو آهي.`:d.unit_change<0?`توهان جو استعمال ${change} يونٽ گهٽ ٿيو آهي.`:"استعمال گذريل مهيني جيترو ئي رهيو.",`بل جي ڪل رقم ${amount} رپيا آهي.`,d.due_date?`بل جمع ڪرائڻ جي آخري تاريخ ${d.due_date} آهي.`:"بل جمع ڪرائڻ جي آخري تاريخ ڏنل ناهي.","هي وضاحت توهان جي داخل ڪيل انگن تي ٻڌل آهي؛ سرڪاري ٽيرف جي تصديق ناهي."],
   "ur-Latn":[`Aap ke bill ki asaan wazahat`,`Is mahine aap ne ${current} units istemal kiye.`,`Pichlay mahine aap ne ${previous} units istemal kiye thay.`,d.unit_change>0?`Istemal mein ${change} units izafa hua hai.`:d.unit_change<0?`Istemal mein ${change} units kami hui hai.`:"Istemal pichlay mahine jitna hi raha.",`Bill ki kul raqam ${amount} rupay hai.`,d.due_date?`Aakhri tareekh ${d.due_date} hai.`:"Aakhri tareekh darj nahin ki gayi.","Yeh wazahat darj karda numbers par mabni hai; sarkari tariff ki tasdeeq nahin."]
  };
  return (lines[lang]||lines.ur).join("\n");
}
$("sample-button").addEventListener("click",()=>{$("current-units").value=180;$("previous-units").value=140;$("total-amount").value=4850;$("due-date").value="2026-12-20";});
$("clear-button").addEventListener("click",()=>{$("bill-form").reset();$("result").hidden=true;});
$("bill-form").addEventListener("submit",async(e)=>{
 e.preventDefault();
 const t=UI[currentLanguage]||UI.ur;
 try{
  const bill=readBill(), data=calculate(bill);
  let explanation=localExplain(data,currentLanguage), mode="offline";
  try{
   if(navigator.onLine){
    const response=await fetch("/api/explain",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({bill,language:currentLanguage})});
    if(response.ok){const payload=await response.json();explanation=payload.explanation||explanation;mode=payload.mode||"offline";}
   }
  }catch(_){/* Local explanation remains available. */}
  $("stat-units").textContent=number(data.current_units);
  $("stat-amount").textContent="Rs. "+number(data.total_amount);
  $("stat-change").textContent=(data.unit_change>0?"+":data.unit_change<0?"−":"")+number(Math.abs(data.unit_change));
  $("explanation").textContent=explanation;
  $("mode").textContent=mode==="ai"?t.ai:t.offline;
  $("result").hidden=false;
  $("result").scrollIntoView({behavior:"smooth",block:"start"});
 }catch(err){alert(t.error);}
});
$("speak-button").addEventListener("click",()=>{
 const t=UI[currentLanguage]||UI.ur;
 if(!("speechSynthesis" in window)){alert(t.noSpeech);return;}
 window.speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance($("explanation").textContent);
 utterance.lang=({ur:"ur-PK",ps:"ps-AF",pa:"pa-IN",sd:"sd-PK","ur-Latn":"ur-PK"})[currentLanguage]||"ur-PK";
 const voices=window.speechSynthesis.getVoices();
 const prefix=utterance.lang.split("-")[0];
 const voice=voices.find(v=>v.lang.toLowerCase().startsWith(prefix));
 if(voice) utterance.voice=voice;
 window.speechSynthesis.speak(utterance);
});
$("copy-button").addEventListener("click",async()=>{
 const t=UI[currentLanguage]||UI.ur;
 try{await navigator.clipboard.writeText($("explanation").textContent);alert(t.copied);}catch(_){alert($("explanation").textContent);}
});
function updateConnection(){ $("connection").textContent=navigator.onLine?"● Online · Offline-ready":"● Offline mode"; }
window.addEventListener("online",updateConnection);window.addEventListener("offline",updateConnection);updateConnection();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("/service-worker.js").catch(()=>{}));}
