const QUESTIONS = [
 {id:"fn1",topic:"Functions",difficulty:"Warm-up",type:"mc",prompt:"If f(x) = 3x − 4, what is f(5)?",choices:["8","11","15","19"],answer:"11",lesson:"Function notation is a substitution instruction. Replace every x with the input. Example: if g(x)=2x+1, then g(4)=2(4)+1=9. For this problem, substitute 5 for x.",explanation:"f(5)=3(5)−4=11.",mistake:"Substitution error"},
 {id:"fn2",topic:"Functions",difficulty:"Medium",type:"mc",prompt:"Compared with y = x², how is y = (x − 3)² + 2 transformed?",choices:["Left 3, down 2","Right 3, up 2","Right 2, up 3","Left 2, down 3"],answer:"Right 3, up 2",lesson:"In y=(x−h)²+k, h moves the graph horizontally (opposite the sign you see) and k moves it vertically. Example: (x+4)²−1 goes left 4 and down 1.",explanation:"The −3 inside shifts right 3; +2 outside shifts up 2.",mistake:"Misread transformation"},
 {id:"q1",topic:"Quadratics",difficulty:"Warm-up",type:"mc",prompt:"What are the solutions to x² − 5x + 6 = 0?",choices:["1 and 6","2 and 3","−2 and −3","0 and 6"],answer:"2 and 3",lesson:"To factor x²+bx+c, find two numbers that multiply to c and add to b. Example: x²−7x+12=(x−3)(x−4), so x=3 or 4.",explanation:"(x−2)(x−3)=0, so x=2 or x=3.",mistake:"Factoring error"},
 {id:"q2",topic:"Quadratics",difficulty:"Honors",type:"text",prompt:"For 2x² − 5x + 7 = 0, how many real solutions are there?",answer:["0","zero","no real solutions","none"],lesson:"Use the discriminant b²−4ac. Positive means 2 real roots, zero means 1, and negative means no real roots. Example: x²+2x+5 has 4−20<0, so no real roots.",explanation:"The discriminant is (−5)²−4(2)(7)=−31, so there are 0 real solutions.",mistake:"Discriminant error"},
 {id:"c1",topic:"Complex Numbers",difficulty:"Medium",type:"mc",prompt:"Simplify i¹⁸.",choices:["1","−1","i","−i"],answer:"−1",lesson:"Powers of i repeat every four: i, −1, −i, 1. Divide the exponent by 4 and use the remainder. 10 leaves remainder 2, so i¹⁰=i²=−1.",explanation:"18 leaves remainder 2 when divided by 4, so i¹⁸=i²=−1.",mistake:"Power cycle error"},
 {id:"p1",topic:"Polynomials",difficulty:"Medium",type:"mc",prompt:"What is the remainder when p(x)=x³−2x+5 is divided by x−2?",choices:["1","5","7","9"],answer:"9",lesson:"The Remainder Theorem says the remainder after dividing p(x) by x−a is p(a). Example: for x²+1 divided by x−3, the remainder is 3²+1=10.",explanation:"p(2)=8−4+5=9.",mistake:"Evaluation error"},
 {id:"p2",topic:"Polynomials",difficulty:"Honors",type:"tf",prompt:"True or false: A zero with even multiplicity makes a polynomial graph cross the x-axis.",choices:["True","False"],answer:"False",lesson:"At odd-multiplicity zeros, a graph crosses the axis. At even-multiplicity zeros, it touches and turns. Think of y=x² touching at zero versus y=x³ crossing.",explanation:"False. Even multiplicity touches and turns; odd multiplicity crosses.",mistake:"Multiplicity confusion"},
 {id:"r1",topic:"Rational Functions",difficulty:"Medium",type:"mc",prompt:"Simplify (x² − 9)/(x − 3), where x ≠ 3.",choices:["x − 3","x + 3","x² + 3","1"],answer:"x + 3",lesson:"Factor before canceling. A difference of squares a²−b²=(a−b)(a+b). Example: (x²−16)/(x−4)=x+4, while x=4 remains excluded.",explanation:"Factor as (x−3)(x+3), then cancel x−3. The restriction x≠3 remains.",mistake:"Domain restriction"},
 {id:"r2",topic:"Rational Functions",difficulty:"Honors",type:"mc",prompt:"What feature does f(x)=(x−2)/((x−2)(x+1)) have at x=2?",choices:["Vertical asymptote","Hole","x-intercept","No special feature"],answer:"Hole",lesson:"A factor that cancels creates a hole at its zero. A denominator factor that remains creates a vertical asymptote. Example: (x−4)/((x−4)(x+2)) has a hole at x=4.",explanation:"The x−2 factor cancels, so x=2 is a hole.",mistake:"Asymptote/hole confusion"},
 {id:"rad1",topic:"Radicals",difficulty:"Medium",type:"mc",prompt:"Simplify √72.",choices:["6√2","12√6","8√9","3√8"],answer:"6√2",lesson:"Look for the largest perfect-square factor. Example: √50=√(25·2)=5√2. Here, find a perfect square inside 72.",explanation:"72=36·2, so √72=6√2.",mistake:"Radical simplification"},
 {id:"e1",topic:"Exponential Functions",difficulty:"Warm-up",type:"text",prompt:"Solve 3 · 2ˣ = 48.",answer:["4","x=4","x = 4"],lesson:"Isolate the exponential expression, then match powers with the same base. Example: 5·3ˣ=135 gives 3ˣ=27=3³, so x=3.",explanation:"Divide by 3: 2ˣ=16=2⁴, so x=4.",mistake:"Exponent rule error"},
 {id:"log1",topic:"Logarithms",difficulty:"Medium",type:"mc",prompt:"Rewrite log₂(32)=5 in exponential form.",choices:["5²=32","2⁵=32","32²=5","2³²=5"],answer:"2⁵=32",lesson:"logₐ(b)=c means aᶜ=b. The base stays the base. Example: log₃(81)=4 becomes 3⁴=81.",explanation:"The base 2 raised to the exponent 5 equals 32.",mistake:"Log form confusion"},
 {id:"s1",topic:"Sequences",difficulty:"Warm-up",type:"text",prompt:"Find the 8th term of the arithmetic sequence 5, 8, 11, …",answer:["26","a8=26","a₈=26"],lesson:"For an arithmetic sequence, aₙ=a₁+(n−1)d. Example: 2,7,12,… has a₆=2+5(5)=27.",explanation:"a₈=5+(8−1)(3)=26.",mistake:"Sequence formula error"},
 {id:"sys1",topic:"Systems",difficulty:"Medium",type:"mc",prompt:"Solve: y=2x+1 and y=−x+7.",choices:["(2, 5)","(3, 7)","(1, 3)","(4, 9)"],answer:"(2, 5)",lesson:"At an intersection, both y-expressions are equal. Set them equal, solve for x, then substitute. Example: y=x+2 and y=−x+6 gives x=2, y=4.",explanation:"2x+1=−x+7 gives x=2 and y=5.",mistake:"System substitution error"},
 {id:"t1",topic:"Trigonometry",difficulty:"Honors",type:"mc",prompt:"Convert 150° to radians.",choices:["π/6","5π/6","3π/2","5π/3"],answer:"5π/6",lesson:"Multiply degrees by π/180 and simplify. Example: 60°·π/180=π/3.",explanation:"150·π/180=5π/6.",mistake:"Degree/radian conversion"}
];
const KEY="algebraGlowUpDataV2";
const GENERATOR_VERSION=21;
let data=load(), exam=null, timerId=null, pendingPracticeSource="", currentDailyMission=null;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const THEME_BAR_COLORS={lavender:"#7357d6",ocean:"#147c87",matcha:"#557a43",sunset:"#e3625b",midnight:"#12121d",bubblegum:"#d84f8d",classic:"#40556b",cloud:"#4169b1",latte:"#895b3e",cherry:"#1a0e15",aurora:"#5368d9",cosmic:"#28133f",tropical:"#078d8c",peach:"#d85669",golden:"#b76b25","dark-ocean":"#051720","dark-forest":"#071610","dark-rose":"#170b14","dark-ember":"#170b09","dark-galaxy":"#080d22"};
function applyTheme(theme){theme=theme||"lavender";document.documentElement.dataset.theme=theme;let meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",THEME_BAR_COLORS[theme]||THEME_BAR_COLORS.lavender)}
function defaultData(){return{profile:{},feedback:{sound:true,haptics:true,quiet:false},history:[],draft:null,offlineAccount:null,pendingActivity:[],generatorLog:{usedPromptKeys:[],usedPromptTexts:[],sessionCounter:0,topicCounters:{}}}}
function shapeData(saved){saved=saved||defaultData();saved.profile=saved.profile||{};saved.feedback=saved.feedback&&typeof saved.feedback==="object"?saved.feedback:{};saved.feedback={sound:saved.feedback.sound!==false,haptics:saved.feedback.haptics!==false,quiet:saved.feedback.quiet===true};saved.history=Array.isArray(saved.history)?saved.history.map(regradeSavedResult):[];saved.offlineAccount=saved.offlineAccount&&typeof saved.offlineAccount==="object"?saved.offlineAccount:null;saved.pendingActivity=Array.isArray(saved.pendingActivity)?saved.pendingActivity.slice(-200):[];saved.generatorLog=saved.generatorLog||{};saved.generatorLog.usedPromptKeys=Array.isArray(saved.generatorLog.usedPromptKeys)?saved.generatorLog.usedPromptKeys:[];saved.generatorLog.usedPromptTexts=Array.isArray(saved.generatorLog.usedPromptTexts)?saved.generatorLog.usedPromptTexts:[];saved.generatorLog.sessionCounter=Number(saved.generatorLog.sessionCounter)||0;saved.generatorLog.topicCounters=saved.generatorLog.topicCounters&&typeof saved.generatorLog.topicCounters==="object"?saved.generatorLog.topicCounters:{};if(saved.draft&&saved.draft.generatorVersion!==GENERATOR_VERSION)saved.draft=null;return saved}
function load(){try{return shapeData(JSON.parse(localStorage.getItem(KEY))||defaultData())}catch{return defaultData()}}
function save(){localStorage.setItem(KEY,JSON.stringify(data))}
let audioContext=null;
const FEEDBACK_PATTERNS={
  tap:{echo:.015,tones:[[350,285,0,.065,.02,"sine",0,0]],vibration:8},
  correct:{echo:.035,tones:[[440,466,0,.11,.03,"sine",.035,-.12],[554,587,.07,.14,.028,"triangle",.03,.12],[659,698,.145,.18,.024,"sine",.025,0]],vibration:35},
  incorrect:{echo:.015,tones:[[330,294,0,.12,.021,"triangle",.02,-.08],[262,233,.085,.15,.016,"sine",0,.08]],vibration:[25,45,25]},
  complete:{echo:.045,tones:[[392,415,0,.13,.028,"triangle",.025,-.16],[494,523,.085,.14,.029,"triangle",.025,.14],[587,622,.17,.17,.028,"sine",.025,-.08],[698,740,.265,.23,.025,"sine",.035,.1]],vibration:[35,45,35,45,70]}
};
function feedbackOptions(){return data.feedback||{sound:true,haptics:true,quiet:false}}
function hapticsSupported(){return typeof navigator!=="undefined"&&typeof navigator.vibrate==="function"}
function soundContext(){if(!window.AudioContext&&!window.webkitAudioContext)return null;if(!audioContext)audioContext=new (window.AudioContext||window.webkitAudioContext)();if(audioContext.state==="suspended")audioContext.resume().catch(()=>{});return audioContext}
function playSoundFeedback(kind){let options=feedbackOptions(),pattern=FEEDBACK_PATTERNS[kind];if(options.quiet||!options.sound||!pattern)return;try{let ctx=soundContext();if(!ctx)return;let now=ctx.currentTime,master=ctx.createGain(),delay=ctx.createDelay(.4),echoGain=ctx.createGain();master.gain.setValueAtTime(.62,now);delay.delayTime.setValueAtTime(.085,now);echoGain.gain.setValueAtTime(pattern.echo||0,now);master.connect(ctx.destination);master.connect(delay);delay.connect(echoGain);echoGain.connect(ctx.destination);let addVoice=(startFrequency,endFrequency,startDelay,duration,volume,wave,harmonic,pan)=>{let start=now+startDelay,stop=start+duration,oscillator=ctx.createOscillator(),gain=ctx.createGain(),filter=ctx.createBiquadFilter(),panner=ctx.createStereoPanner?ctx.createStereoPanner():null;oscillator.type=wave;oscillator.frequency.setValueAtTime(startFrequency,start);oscillator.frequency.exponentialRampToValueAtTime(endFrequency,stop);filter.type="lowpass";filter.frequency.setValueAtTime(kind==="tap"?1700:2400,start);gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(volume,start+.009);gain.gain.exponentialRampToValueAtTime(volume*.48,start+duration*.34);gain.gain.exponentialRampToValueAtTime(.0001,stop);oscillator.connect(filter);filter.connect(gain);if(panner){panner.pan.setValueAtTime(pan||0,start);gain.connect(panner);panner.connect(master)}else gain.connect(master);oscillator.start(start);oscillator.stop(stop+.025);if(harmonic){let warmth=ctx.createOscillator(),warmthGain=ctx.createGain();warmth.type="sine";warmth.frequency.setValueAtTime(startFrequency*2,start+.006);warmth.frequency.exponentialRampToValueAtTime(endFrequency*2,stop);warmthGain.gain.setValueAtTime(.0001,start+.006);warmthGain.gain.exponentialRampToValueAtTime(volume*harmonic,start+.018);warmthGain.gain.exponentialRampToValueAtTime(.0001,stop);warmth.connect(warmthGain);warmthGain.connect(master);warmth.start(start+.006);warmth.stop(stop+.02)}};pattern.tones.forEach(tone=>addVoice(...tone));setTimeout(()=>{try{master.disconnect();delay.disconnect();echoGain.disconnect()}catch(error){}},1400)}catch(error){}}
function playHapticFeedback(kind){let options=feedbackOptions(),pattern=FEEDBACK_PATTERNS[kind];if(options.quiet||!options.haptics||!pattern||!hapticsSupported())return;try{navigator.vibrate(pattern.vibration)}catch(error){}}
function playFeedback(kind){playSoundFeedback(kind);playHapticFeedback(kind)}
const BESTIE_QUESTION_HYPE=[
  "YOU'RE COOKING—KEEP GOING 🔥",
  "ACADEMIC WEAPON MODE: ON ✨",
  "THE MATH AURA IS RISING 📈",
  "LOCKED IN. UNSTOPPABLE. ICONIC.",
  "ONE STEP CLOSER TO ALGEBRA DOMINATION 💅",
  "THIS QUESTION DOES NOT STAND A CHANCE ⚡"
];
const BESTIE_CORRECT_HYPE=[
  "YESSS THAT ATE 🔥",
  "PERIODDD—NEXT ONE ✨",
  "OH, YOU'RE COOKINGGG 👩‍🍳",
  "ACADEMIC WEAPON BEHAVIOR.",
  "THE ANSWER NEVER STOOD A CHANCE 💅"
];
const BESTIE_RETRY_HYPE=[
  "TINY PLOT TWIST—WE KEEP MOVING 💅",
  "OKAY, SPICY ONE. YOU'RE STILL COOKING 🔥",
  "NOT THE VILLAIN ARC 😭 WE'LL REVIEW IT.",
  "NO SPIRALING—THIS IS PART OF THE GLOW-UP ✨"
];
function isBestieMode(){return data.profile.voice!=="formal"}
function bestieName(){return String(data.profile.name||"Bestie").trim()||"Bestie"}
function bestieLine(lines,index=0){return lines[Math.abs(Number(index)||0)%lines.length]}
function bestieQuestionHeading(index=0){return `${bestieName().toUpperCase()}, ${bestieLine(BESTIE_QUESTION_HYPE,index)}`}
function syncVoiceUI(){
  let bestie=$("#voiceMode")?.value==="bestie";
  document.body.dataset.voice=bestie?"bestie":"formal";
  if($("#startExamButton"))$("#startExamButton").innerHTML=bestie?"START THE GLOW-UP 🔥 <span>→</span>":"Start today’s exam <span>→</span>";
  if($("#resumeExam"))$("#resumeExam").innerHTML=bestie?"THE COMEBACK STARTS NOW ✨ <span>→</span>":"Resume saved test <span>→</span>";
  if($("#makeWorksheet"))$("#makeWorksheet").innerHTML=bestie?"PRINT THE SLAY SHEET <span>🖨</span>":"Make printable worksheet <span>🖨</span>";
}
function applyVoicePreview(){
  if($("#voiceMode"))data.profile.voice=$("#voiceMode").value;
  save();
  syncVoiceUI();
  updateSetupMode();
  if(exam&&!$("#examView")?.classList.contains("hidden"))renderQuestion();
}
function syncFeedbackSettings(){let options=feedbackOptions(),sound=$("#soundEffects"),haptics=$("#hapticEffects"),quiet=$("#quietMode"),supportsHaptics=hapticsSupported();if(!sound||!haptics||!quiet)return;sound.checked=options.sound;haptics.checked=options.haptics&&supportsHaptics;quiet.checked=options.quiet;sound.disabled=options.quiet;haptics.disabled=options.quiet||!supportsHaptics;let supportText=$("#hapticSupportText");if(supportText)supportText.textContent=supportsHaptics?"Small vibrations on supported phones":"Not available in this browser";$("#feedbackSettings")?.classList.toggle("quiet-active",options.quiet)}
function changeFeedbackSetting(event){let options=feedbackOptions(),id=event.target.id;if(id==="soundEffects")options.sound=event.target.checked;if(id==="hapticEffects")options.haptics=event.target.checked;if(id==="quietMode")options.quiet=event.target.checked;data.feedback=options;save();syncFeedbackSettings();if(id==="soundEffects"&&options.sound&&!options.quiet)playSoundFeedback("correct");if(id==="hapticEffects"&&options.haptics&&!options.quiet)playHapticFeedback("correct");if(id==="quietMode"&&!options.quiet)playFeedback("tap")}
function normalize(v){return String(v??"").toLowerCase().replace(/\s/g,"").replace(/[−–]/g,"-").replace(/[₀-₉]/g,c=>"₀₁₂₃₄₅₆₇₈₉".indexOf(c))}
function questionKey(q){return normalize(`${q.topic}|${q.prompt}`)}
function rememberQuestionSet(questions){data=shapeData(data);let keys=data.generatorLog.usedPromptKeys,texts=data.generatorLog.usedPromptTexts,seen=new Set(keys);questions.forEach(q=>{let key=questionKey(q);if(!seen.has(key)){keys.push(key);texts.push(`${q.topic}: ${q.prompt}`);seen.add(key)}});data.generatorLog.usedPromptKeys=keys.slice(-5000);data.generatorLog.usedPromptTexts=texts.slice(-500);save()}
function logFormKey(value){
  let s=String(value??"").toLowerCase().replace(/[₂₃₄₅₆₇₈₉₀₁]/g,c=>"₀₁₂₃₄₅₆₇₈₉".indexOf(c)).replace(/equals/g,"=").replace(/\s+/g," ").trim();
  let patterns=[
    /log\s*[_ ]?\s*(\d+)\s*\(?\s*(\d+)\s*\)?\s*=\s*(\d+)/,
    /log\s*base\s*(?:of\s*)?(\d+)\s*(?:of\s*)?(\d+)\s*=\s*(\d+)/,
    /log\s*(\d+)\s*(?:of\s*)?(\d+)\s*=\s*(\d+)/
  ];
  for(let p of patterns){let m=s.match(p);if(m)return `${m[1]}|${m[2]}|${m[3]}`}
  return "";
}
function logExpressionKey(value){return String(value??"").toLowerCase().replace(/logarithm/g,"log").replace(/log\s*base\s*([a-z0-9]+)\s*of\s*/g,"log_$1").replace(/[₀-₉]/g,c=>"₀₁₂₃₄₅₆₇₈₉".indexOf(c)).replace(/[−–]/g,"-").replace(/[×·*]/g,"").replace(/[()\s]/g,"")}
function numericValueKey(value){let s=String(value??"").toLowerCase().replace(/[−–]/g,"-").trim().replace(/^(?:the\s+)?(?:answer|value|remainder|solution|x|y)\s*(?:is|=|:)\s*/i,"").replace(/\s+/g,"");return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)?String(Number(s)):""}
function numericSolutionSetKey(value){let s=String(value??"").toLowerCase().replace(/[−–]/g,"-");if(!/(?:,|\bor\b|\band\b)/.test(s))return"";let values=s.match(/[+-]?(?:\d+(?:\.\d+)?|\.\d+)/g);return values&&values.length>1?values.map(Number).sort((a,b)=>a-b).join("|"):""}
function cleanMathExpression(value){
  const superscripts={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9"};
  let s=String(value??"").toLowerCase().trim()
    .replace(/[−–—]/g,"-").replace(/[×·]/g,"*").replace(/÷/g,"/").replace(/π/g,"pi")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,run=>"^"+[...run].map(char=>superscripts[char]).join(""))
    .replace(/√\s*\(?\s*([a-z0-9.]+)\s*\)?/g,"sqrt($1)")
    .replace(/\b(?:square\s+root\s+of|sqrt)\s+([a-z0-9.]+)/g,"sqrt($1)")
    .replace(/\b(?:the\s+)?(?:answer|value|remainder|solution)\s*(?:is|=|:)\s*/g,"")
    .replace(/\s+/g,"");
  s=s.replace(/sqrt(?!\()([a-z0-9.]+)/g,"sqrt($1)");
  return s;
}
function tokenizeMathExpression(value){
  let source=cleanMathExpression(value);
  if(!source||/\blog\b/.test(source))return null;
  let tokens=source.match(/sqrt|pi|(?:\d+\.\d*|\.\d+|\d+)|[a-z]|[()+\-*/^]/g);
  if(!tokens||tokens.join("")!==source)return null;
  let output=[],endsValue=token=>/^(?:\d+(?:\.\d*)?|\.\d+|[a-z]|pi|\))$/.test(token),startsValue=token=>/^(?:\d+(?:\.\d*)?|\.\d+|[a-z]|pi|\(|sqrt)$/.test(token);
  tokens.forEach(token=>{let previous=output[output.length-1];if(previous&&endsValue(previous)&&startsValue(token)&&!(previous==="sqrt"))output.push("*");output.push(token)});
  return output;
}
function evaluateMathExpression(value,scope={}){
  let tokens=tokenizeMathExpression(value),index=0;
  if(!tokens)return NaN;
  const parseExpression=()=>{let result=parseTerm();while(tokens[index]==="+"||tokens[index]==="-"){let op=tokens[index++],right=parseTerm();result=op==="+"?result+right:result-right}return result};
  const parseTerm=()=>{let result=parsePower();while(tokens[index]==="*"||tokens[index]==="/"){let op=tokens[index++],right=parsePower();result=op==="*"?result*right:result/right}return result};
  const parsePower=()=>{let result=parseUnary();if(tokens[index]==="^"){index++;result=result**parsePower()}return result};
  const parseUnary=()=>{if(tokens[index]==="+"){index++;return parseUnary()}if(tokens[index]==="-"){index++;return-parseUnary()}return parsePrimary()};
  const parsePrimary=()=>{let token=tokens[index++];if(token==="("){let result=parseExpression();if(tokens[index++]!==")")return NaN;return result}if(token==="sqrt"){let result=parsePrimary();return result<0?NaN:Math.sqrt(result)}if(token==="pi")return Math.PI;if(/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token||""))return Number(token);if(/^[a-z]$/.test(token||""))return Number(scope[token]);return NaN};
  let result=parseExpression();
  return index===tokens.length&&Number.isFinite(result)?result:NaN;
}
function mathVariables(value){let tokens=tokenizeMathExpression(value)||[];return [...new Set(tokens.filter(token=>/^[a-z]$/.test(token)))]}
function nearlyEqual(a,b){return Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=1e-7*Math.max(1,Math.abs(a),Math.abs(b))}
function expressionEquivalent(left,right){
  let variables=[...new Set([...mathVariables(left),...mathVariables(right)])];
  if(!variables.length)return nearlyEqual(evaluateMathExpression(left),evaluateMathExpression(right));
  let samples=[-3,-1,.5,2,4,7],valid=0;
  for(let i=0;i<samples.length;i++){let scope={};variables.forEach((variable,j)=>scope[variable]=samples[(i+j)%samples.length]);let a=evaluateMathExpression(left,scope),b=evaluateMathExpression(right,scope);if(!Number.isFinite(a)||!Number.isFinite(b))continue;if(!nearlyEqual(a,b))return false;valid++}
  return valid>=3;
}
function equationEquivalent(left,right){
  let splitEquation=value=>{let parts=cleanMathExpression(value).split("=");return parts.length===2?parts:null},aParts=splitEquation(left),bParts=splitEquation(right);
  if(!aParts||!bParts)return false;
  let variables=[...new Set([...mathVariables(aParts.join("")),...mathVariables(bParts.join(""))])],samples=variables.length?[-3,-1,.5,2,4,7]:[1],pairs=[];
  for(let i=0;i<samples.length;i++){let scope={};variables.forEach((variable,j)=>scope[variable]=samples[(i+j)%samples.length]);let a=evaluateMathExpression(aParts[0],scope)-evaluateMathExpression(aParts[1],scope),b=evaluateMathExpression(bParts[0],scope)-evaluateMathExpression(bParts[1],scope);if(!Number.isFinite(a)||!Number.isFinite(b))continue;pairs.push([a,b])}
  if(!pairs.length)return false;
  if(pairs.every(([a,b])=>nearlyEqual(a,0)&&nearlyEqual(b,0)))return true;
  let reference=pairs.find(([a,b])=>Math.abs(a)>1e-8&&Math.abs(b)>1e-8);if(!reference)return false;let ratio=reference[0]/reference[1];return pairs.every(([a,b])=>nearlyEqual(a,b*ratio));
}
function orderedPairKey(value){let s=String(value??"").toLowerCase().replace(/[−–—]/g,"-").trim(),match=s.match(/^\(?\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*\)?$/);if(!match){match=s.match(/x\s*=\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)).*?y\s*=\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))/)}return match?`${Number(match[1])},${Number(match[2])}`:""}
function inequalityKey(value){let s=String(value??"").toLowerCase().replace(/[−–—]/g,"-").replace(/≥/g,">=").replace(/≤/g,"<=").replace(/\s+/g,"").replace(/isin|∈/g,"");let direct=s.match(/^([a-z])([<>]=?)([+-]?(?:\d+(?:\.\d+)?|\.\d+))$/);if(direct)return`${direct[1]}${direct[2]}${Number(direct[3])}`;let reverse=s.match(/^([+-]?(?:\d+(?:\.\d+)?|\.\d+))([<>]=?)([a-z])$/);if(reverse){let flip={">":"<","<":">",">=":"<=","<=":">="};return`${reverse[3]}${flip[reverse[2]]}${Number(reverse[1])}`}return""}
function truthKey(value){let s=normalize(value);if(["true","t","yes","correct"].includes(s))return"true";if(["false","f","no","incorrect"].includes(s))return"false";return""}
function isCorrectDetailed(q,a){
  let answers=(Array.isArray(q.answer)?q.answer:[q.answer]).filter(answer=>answer!=null),user=String(a??"");
  if(!user.trim())return{correct:false,method:"blank"};
  for(let expected of answers){
    if(normalize(expected)===normalize(user))return{correct:true,method:"exact"};
    let userTruth=truthKey(user),expectedTruth=truthKey(expected);if(userTruth&&userTruth===expectedTruth)return{correct:true,method:"truth-value"};
    if(q.topic==="Logarithms"){let userLog=logFormKey(user),expectedLog=logFormKey(expected);if(userLog&&userLog===expectedLog)return{correct:true,method:"log-form"};let userExpression=logExpressionKey(user),expectedExpression=logExpressionKey(expected);if(userExpression&&userExpression===expectedExpression)return{correct:true,method:"log-expression"}}
    let pairQuestion=q.topic==="Systems"||/^\s*\(/.test(String(expected)),expectedPair=pairQuestion?orderedPairKey(expected):"",userPair=pairQuestion?orderedPairKey(user):"";if(expectedPair&&userPair)return{correct:expectedPair===userPair,method:"ordered-pair"};
    let expectedInequality=inequalityKey(expected),userInequality=inequalityKey(user);if(expectedInequality&&userInequality)return{correct:expectedInequality===userInequality,method:"inequality"};
    let userNumber=numericValueKey(user),expectedNumber=numericValueKey(expected);if(userNumber&&expectedNumber&&userNumber===expectedNumber)return{correct:true,method:"number"};
    if(!expectedPair&&!userPair){let userSolutions=numericSolutionSetKey(user),expectedSolutions=numericSolutionSetKey(expected);if(userSolutions&&expectedSolutions&&userSolutions===expectedSolutions)return{correct:true,method:"solution-set"}}
    if(equationEquivalent(user,expected))return{correct:true,method:"equivalent-equation"};
    if(expressionEquivalent(user,expected))return{correct:true,method:"equivalent-expression"};
  }
  return{correct:false,method:"unmatched"};
}
function isCorrect(q,a){return isCorrectDetailed(q,a).correct}
function buildExamReview(questions,answers={},hints={},assisted={},confidence={}){return questions.map(q=>{let grading=isCorrectDetailed(q,answers[q.id]);return{id:q.id,topic:q.topic,difficulty:q.difficulty,type:q.type,prompt:q.prompt,choices:Array.isArray(q.choices)?q.choices:[],answer:q.answer,lesson:q.lesson||"",explanation:q.explanation||"",mistake:q.mistake||"",userAnswer:answers[q.id]??"",correct:grading.correct,gradingMethod:grading.method,hinted:Boolean(hints[q.id]),assisted:Boolean(assisted[q.id]),confidence:["guessing","unsure","confident"].includes(confidence[q.id])?confidence[q.id]:""}})}
function regradeSavedResult(result){if(!result||!Array.isArray(result.review)||!result.review.length)return result;let topics={},score=0,unassistedCorrect=0,unassistedTotal=0,confidenceSummary={rated:0,confident:0,confidentCorrect:0,confidentWrong:0,unsureCorrect:0,guessingCorrect:0};result.review=result.review.map(item=>{let local=isCorrectDetailed(item,item.userAnswer),correct=item.aiEquivalent===true||local.correct;score+=correct;topics[item.topic]??={correct:0,total:0};topics[item.topic].total++;topics[item.topic].correct+=correct;if(!item.hinted&&!item.assisted){unassistedTotal++;unassistedCorrect+=correct}if(item.confidence){confidenceSummary.rated++;if(item.confidence==="confident"){confidenceSummary.confident++;if(correct)confidenceSummary.confidentCorrect++;else confidenceSummary.confidentWrong++}if(item.confidence==="unsure"&&correct)confidenceSummary.unsureCorrect++;if(item.confidence==="guessing"&&correct)confidenceSummary.guessingCorrect++}return{...item,correct,gradingMethod:item.aiEquivalent===true?"ai-equivalent":local.method}});Object.values(topics).forEach(item=>item.percent=Math.round(item.correct/item.total*100));result.score=score;result.total=result.review.length;result.percent=Math.round(score/result.total*100);result.grade=grade(result.percent);result.topics=topics;result.unassisted=unassistedTotal?Math.round(unassistedCorrect/unassistedTotal*100):0;result.confidenceSummary=confidenceSummary;return result}

function overallTopicPerformance(history=[]){let aggregate={};history.forEach(result=>Object.entries(result.topics||{}).forEach(([topic,item])=>{aggregate[topic]??={correct:0,total:0};aggregate[topic].correct+=Number(item.correct)||0;aggregate[topic].total+=Number(item.total)||0}));Object.values(aggregate).forEach(item=>item.percent=item.total?Math.round(item.correct/item.total*100):0);return aggregate}
function learningProfile(history=[]){
  let topics={},confidence={rated:0,confident:0,confidentCorrect:0,confidentWrong:0,unsureCorrect:0,guessingCorrect:0},ordered=[...history].sort((a,b)=>new Date(a.date||0)-new Date(b.date||0));
  ordered.forEach(result=>{let stamp=Number.isFinite(new Date(result.date).getTime())?new Date(result.date).getTime():Date.now(),sessionTopics={};(result.review||[]).forEach(item=>{let topic=item.topic||"Mixed review";sessionTopics[topic]??={correct:0,total:0,difficulty:item.difficulty||"Easy"};sessionTopics[topic].total++;sessionTopics[topic].correct+=item.correct?1:0;sessionTopics[topic].difficulty=item.difficulty||sessionTopics[topic].difficulty;if(item.confidence){confidence.rated++;if(item.confidence==="confident"){confidence.confident++;if(item.correct)confidence.confidentCorrect++;else confidence.confidentWrong++}if(item.confidence==="unsure"&&item.correct)confidence.unsureCorrect++;if(item.confidence==="guessing"&&item.correct)confidence.guessingCorrect++}});Object.entries(sessionTopics).forEach(([topic,session])=>{let entry=topics[topic]??={topic,attempts:0,correct:0,wrongCount:0,correctStreak:0,lastAt:0,lastDifficulty:"Easy",latestPercent:0};entry.attempts+=session.total;entry.correct+=session.correct;entry.wrongCount+=session.total-session.correct;entry.latestPercent=Math.round(session.correct/session.total*100);entry.correctStreak=entry.latestPercent>=80?entry.correctStreak+1:0;entry.lastAt=stamp;entry.lastDifficulty=session.difficulty;topics[topic]=entry})});
  const intervals=[1,3,7,14,30];Object.values(topics).forEach(entry=>{entry.accuracy=entry.attempts?Math.round(entry.correct/entry.attempts*100):0;let intervalDays=entry.latestPercent<80?0:intervals[Math.min(intervals.length-1,Math.max(0,entry.correctStreak-1))];entry.dueAt=entry.lastAt+intervalDays*86400000;entry.due=entry.wrongCount>0&&entry.dueAt<=Date.now()});
  return{topics,confidence};
}
function localDayNumber(value){let date=new Date(value);return Number.isFinite(date.getTime())?Math.floor(new Date(date.getFullYear(),date.getMonth(),date.getDate()).getTime()/86400000):null}
function practiceStreak(history=[]){let days=[...new Set(history.map(result=>localDayNumber(result.date)).filter(day=>day!=null))].sort((a,b)=>b-a),today=localDayNumber(new Date()),current=0,best=0,run=0;if(days.length){let expected=days[0]===today?today:days[0]===today-1?today-1:null;if(expected!=null){for(let day of days){if(day===expected){current++;expected--}else if(day<expected)break}}let ascending=[...days].sort((a,b)=>a-b),previous=null;ascending.forEach(day=>{run=previous!=null&&day===previous+1?run+1:1;best=Math.max(best,run);previous=day})}return{current,best}}
function confidenceLabel(value){return({guessing:"Guessing",unsure:"Not sure",confident:"Confident"})[value]||"Not rated"}
function uniqueChoices(answer,candidates){
  let choices=[],seen=new Set();
  [answer,...candidates,"None of these","Cannot be determined","No solution"].forEach(choice=>{
    let key=normalize(choice);
    if(choice!=null&&!seen.has(key)&&choices.length<4){choices.push(choice);seen.add(key)}
  });
  return shuffle(choices);
}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
function grade(p){return p>=93?"A":p>=90?"A−":p>=87?"B+":p>=83?"B":p>=80?"B−":p>=77?"C+":p>=73?"C":p>=70?"C−":p>=60?"Needs review":"Reteach needed"}
function showView(name){$$(".view").forEach(v=>v.classList.add("hidden"));$(`#${name}View`).classList.remove("hidden");$$("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===name));if(name==="dashboard")renderDashboard();if(name==="admin")renderAdmin();if(name==="home"){updateResumeButton();renderLearningMission()}trackView(name);scrollTo(0,0)}
function updateResumeButton(){let b=$("#resumeExam");if(b)b.classList.toggle("hidden",!data.draft)}
function resumeExam(){if(!data.draft){toast("No saved test yet.");return}exam=data.draft;exam.finishing=false;exam.confidence??={};applyProfile();trackActivity("testResumed",{mode:exam.mode,topic:exam.selectedTopic||"Adaptive mix",difficulty:exam.selectedDifficulty||"Mixed",questionCount:exam.questions?.length||0});showView("exam");$("#examStudent").textContent=isBestieMode()?`${bestieName().toUpperCase()}, THE COMEBACK ARC STARTS NOW 🔥`:`${data.profile.name||"Student"}'s saved exam`;renderQuestion();startTimer()}
function dailyMissionRecommendation(){
  if(data.draft)return{kind:"resume",title:"Finish what you started",text:"Your answers and timer are saved. Jump back in exactly where you left off.",meta:[`${data.draft.questions?.length||0} questions`,`Question ${(data.draft.index||0)+1}`]};
  if(!data.history.length)return{kind:"diagnostic",title:"Start with a quick diagnostic",text:"A mixed session will find your strongest topics and the best place to focus next.",meta:["10 questions","Adaptive mix"]};
  let profile=learningProfile(data.history),due=Object.values(profile.topics).filter(topic=>topic.due).sort((a,b)=>a.accuracy-b.accuracy||b.wrongCount-a.wrongCount)[0],performance=overallTopicPerformance(data.history);
  if(due){let difficulty=due.accuracy<45?"Easy":due.accuracy<75?"Medium":due.lastDifficulty||"Medium";return{kind:"review",topic:due.topic,difficulty,title:`Review ${due.topic} before it fades`,text:`A focused five-question refresh is due now. You have ${due.wrongCount} saved learning moment${due.wrongCount===1?"":"s"} in this topic.`,meta:["5 fresh questions",difficulty,"About 10 minutes"]}}
  let weakest=Object.entries(performance).sort((a,b)=>a[1].percent-b[1].percent)[0],topic=weakest?.[0]||allTopics()[0],percent=weakest?.[1]?.percent??0,difficulty=percent<50?"Easy":percent<80?"Medium":"Honors";
  return{kind:"focus",topic,difficulty,title:`Build your ${topic} streak`,text:`This is your highest-impact topic right now. A short focused set will strengthen it without overwhelming you.`,meta:["5 fresh questions",difficulty,"About 10 minutes"]};
}
function renderLearningMission(){let card=$("#dailyMissionCard");if(!card)return;currentDailyMission=dailyMissionRecommendation();card.dataset.missionKind=currentDailyMission.kind;$("#dailyMissionTitle").textContent=currentDailyMission.title;$("#dailyMissionText").textContent=currentDailyMission.text;$("#dailyMissionMeta").innerHTML=currentDailyMission.meta.map(item=>`<span>${escapeHtml(item)}</span>`).join("");$("#startDailyMission").textContent=currentDailyMission.kind==="resume"?"Resume mission →":currentDailyMission.kind==="diagnostic"?"Start diagnostic →":"Start focused review →"}
function requireLearnerName(){if($("#studentName").value.trim())return true;$("#setupForm").scrollIntoView({behavior:"smooth",block:"start"});$("#studentName").focus();toast("Add your first name so the session can be saved.");return false}
function launchFocusedPractice(topic,difficulty="Medium",source="learning mission",count=5,minutes=10){if(!requireLearnerName())return;pendingPracticeSource=source;$("#examMode").value="topic";$("#topicSelect").value=topic;$("#topicDifficulty").value=difficulty;$("#topicQuestionCount").value=String(count);$("#topicTestMinutes").value=String(minutes);updateSetupMode();startExam({preventDefault(){}})}
function startDailyMission(){currentDailyMission=dailyMissionRecommendation();if(currentDailyMission.kind==="resume"){resumeExam();return}if(!requireLearnerName())return;if(currentDailyMission.kind==="diagnostic"){pendingPracticeSource="daily diagnostic";$("#examMode").value="adaptive";updateSetupMode();startExam({preventDefault(){}});return}launchFocusedPractice(currentDailyMission.topic,currentDailyMission.difficulty,"daily mission")}
const ADMIN_EMAILS=(window.APP_ADMIN_EMAILS||[]).map(e=>e.toLowerCase());
const ADMIN_EMAIL_ALIASES=Object.fromEntries(Object.entries(window.APP_ADMIN_EMAIL_ALIASES||{}).map(([oldEmail,newEmail])=>[oldEmail.toLowerCase(),newEmail.toLowerCase()]));
let fb=null,authUser=null,account=null,functionsApi=null,accountUnsub=null;
function isOffline(){return typeof navigator!=="undefined"&&navigator.onLine===false}
function rememberOfflineAccount(){
  if(!authUser)return;
  let current=account||data.offlineAccount||{},email=canonicalAccountEmail(current.email||authUser.email||"");
  data.offlineAccount={uid:authUser.uid||current.uid||email,email,displayName:current.displayName||authUser.displayName||"",accountType:current.accountType||"basic",premiumStatus:current.premiumStatus||"none",lastTestDate:current.lastTestDate||"",testsToday:Number(current.testsToday)||0};
  save();
}
function restoreOfflineSession(){
  let cached=data.offlineAccount;
  if(!cached?.email)return false;
  authUser={uid:cached.uid||cached.email,email:cached.email,displayName:cached.displayName||"",offline:true};
  account={...cached};
  renderAccount();
  forceAuthGate(false);
  showAuthMessage("Offline Mode: using the account saved on this device.");
  return true;
}
function updateConnectionStatus(){let badge=$("#connectionStatus");if(!badge)return;let offline=isOffline();badge.classList.toggle("hidden",!offline);badge.textContent=offline?"Offline Mode • saved on this device":"";document.body.classList.toggle("offline-mode",offline)}
async function saveExamResultToCloud(result){if(isOffline()||!fb||!authUser||authUser.offline||!result?.id)return;try{let clean=JSON.parse(JSON.stringify(result));await fb.firestore().collection("users").doc(authUser.uid).collection("examResults").doc(String(result.id)).set(clean)}catch(error){console.warn("Could not save exam result to account:",error)}}
async function syncExamResultsWithCloud(){if(isOffline()||!fb||!authUser||authUser.offline)return;try{let collection=fb.firestore().collection("users").doc(authUser.uid).collection("examResults"),snapshot=await collection.limit(100).get(),cloud=snapshot.docs.map(doc=>({id:doc.id,...doc.data()})),cloudIds=new Set(cloud.map(result=>String(result.id))),local=data.history.slice(0,100),batch=fb.firestore().batch(),writes=0;local.forEach(result=>{if(!cloudIds.has(String(result.id))){batch.set(collection.doc(String(result.id)),JSON.parse(JSON.stringify(result)));writes++}});if(writes)await batch.commit();let merged=new Map();cloud.forEach(result=>merged.set(String(result.id),result));local.forEach(result=>merged.set(String(result.id),result));data.history=[...merged.values()].map(regradeSavedResult).sort((a,b)=>new Date(b.date||0)-new Date(a.date||0)).slice(0,100);save();if(!$("#dashboardView")?.classList.contains("hidden"))renderDashboard();if(!$("#homeView")?.classList.contains("hidden"))renderLearningMission()}catch(error){console.warn("Could not sync saved exam results:",error)}}
function firebaseConfigured(){return window.firebase&&window.FIREBASE_CONFIG&&!String(window.FIREBASE_CONFIG.apiKey||"").includes("PASTE_")}
function callFn(name,data={}){if(!functionsApi)throw new Error("Firebase Functions are not ready.");return functionsApi.httpsCallable(name)(data).then(r=>r.data)}
let trackedAppOpenUid="",lastTrackedView="",lastTrackedViewAt=0;
function queueActivity(type,details,count){data.pendingActivity??=[];data.pendingActivity.push({type,details,count,queuedAt:new Date().toISOString()});data.pendingActivity=data.pendingActivity.slice(-200);save()}
async function trackActivity(type,details={},count=1){if(!authUser)return null;if(isOffline()||!functionsApi||authUser.offline){queueActivity(type,details,count);return null}try{return await callFn("logUsage",{type,count,details})}catch(error){console.warn(`Activity tracking (${type}):`,error);queueActivity(type,details,count);return null}}
async function flushPendingActivity(){if(isOffline()||!functionsApi||!authUser||authUser.offline||!data.pendingActivity?.length)return;let pending=[...data.pendingActivity],remaining=[];for(let item of pending){try{await callFn("logUsage",{type:item.type,count:item.count,details:{...(item.details||{}),source:item.details?.source||"offline sync"}})}catch(error){remaining.push(item)}}data.pendingActivity=remaining;save()}
function trackView(name){let now=Date.now();if(name===lastTrackedView&&now-lastTrackedViewAt<30000)return;lastTrackedView=name;lastTrackedViewAt=now;trackActivity("pageViewed",{view:name})}
function showAuthMessage(msg){let el=$("#authMessage");if(el)el.textContent=msg}
function setAuthGate(show){let gate=$("#authGate");if(!gate)return;gate.classList.toggle("hidden",!show);gate.style.display=show?"grid":"none";gate.setAttribute("aria-hidden",show?"false":"true");$("#signOutButton")?.classList.toggle("hidden",show)}
function renderAccount(){let email=canonicalAccountEmail(account?.email||authUser?.email||""),isAdmin=isAdminEmail(email),isPremium=account?.accountType==="premium"||account?.premiumStatus==="approved"||isAdmin;$("#adminNav")?.classList.toggle("hidden",!isAdmin);$("#accountBox")?.classList.toggle("hidden",!authUser);$("#accountEmail").textContent=email;$("#accountStatus").textContent=isPremium?"Premium account":"Basic account";$("#upgradePremium")?.classList.toggle("hidden",isPremium)}
function isPremiumAccount(){return account?.accountType==="premium"||account?.premiumStatus==="approved"||isAdminEmail(authUser?.email)}
function todayKey(){return new Date().toISOString().slice(0,10)}
function canonicalAccountEmail(email){let normalized=String(email||"").toLowerCase();return ADMIN_EMAIL_ALIASES[normalized]||normalized}
function isAdminEmail(email){return ADMIN_EMAILS.includes(canonicalAccountEmail(email))}
function countUsage(items,ms){let since=Date.now()-ms;return items.filter(x=>x.createdAt?.seconds*1000>=since).length}
async function syncAccount(){if(isOffline()||!functionsApi||authUser?.offline){account=data.offlineAccount||account;renderAccount();showAuthMessage("Offline Mode: changes will sync when internet returns.");return account}try{let result=await callFn("syncUser");account=result.user;rememberOfflineAccount();renderAccount();showAuthMessage("");return account}catch(err){if(data.offlineAccount){account={...data.offlineAccount};renderAccount();showAuthMessage("Connection unavailable. Continuing in Offline Mode.");return account}showAuthMessage(err.message||"Could not sync account.");return null}}
async function canStartPractice(details={}){
  if(!authUser&&!restoreOfflineSession()){setAuthGate(true);toast(isOffline()?"Connect once and sign in before using Offline Mode.":"Please sign in first.");return false}
  let today=todayKey();
  if(!isOffline()&&functionsApi&&!authUser.offline){
    try{
      await syncAccount();
      await callFn("startTestSession",{details});
      let current=account||data.offlineAccount||{},nextCount=current.lastTestDate===today?(Number(current.testsToday)||0)+1:1;
      account={...current,uid:authUser.uid,email:canonicalAccountEmail(authUser.email),lastTestDate:today,testsToday:nextCount};rememberOfflineAccount();return true;
    }catch(error){
      if(String(error?.code||"").includes("resource-exhausted")||/one test per day/i.test(error?.message||"")){toast("Basic accounts can take one test per day. You can request premium for unlimited tests.");return false}
      console.warn("Online test check unavailable; using device allowance:",error);
    }
  }
  let current=account||data.offlineAccount||{},premium=current.accountType==="premium"||current.premiumStatus==="approved"||isAdminEmail(authUser.email);
  if(!premium&&current.lastTestDate===today&&(Number(current.testsToday)||0)>=1){toast("Basic accounts can take one test per day. You can request premium for unlimited tests.");return false}
  let nextCount=current.lastTestDate===today?(Number(current.testsToday)||0)+1:1;
  account={...current,uid:authUser.uid,email:canonicalAccountEmail(authUser.email),lastTestDate:today,testsToday:nextCount};
  rememberOfflineAccount();
  if(isOffline())toast("Offline test ready • results will save on this device.");
  return true;
}
async function requestPremium(){if(isOffline()){toast("Reconnect to request Premium.");return}try{if(!authUser)return;let res=await callFn("requestPremium");toast(res.status==="already-premium"?"You are already premium.":"Premium request sent to admin.");await syncAccount()}catch(err){toast(err.message||"Could not request premium.")}}
function decodeFirestoreValue(value={}){if("nullValue"in value)return null;if("booleanValue"in value)return value.booleanValue;if("integerValue"in value)return Number(value.integerValue);if("doubleValue"in value)return Number(value.doubleValue);if("timestampValue"in value){let ms=Date.parse(value.timestampValue);return{seconds:Number.isFinite(ms)?Math.floor(ms/1000):0,nanoseconds:0}}if("stringValue"in value)return value.stringValue;if("referenceValue"in value)return value.referenceValue;if("bytesValue"in value)return value.bytesValue;if("geoPointValue"in value)return value.geoPointValue;if("arrayValue"in value)return(value.arrayValue.values||[]).map(decodeFirestoreValue);if("mapValue"in value)return Object.fromEntries(Object.entries(value.mapValue.fields||{}).map(([key,item])=>[key,decodeFirestoreValue(item)]));return null}
function decodeFirestoreDocument(document={}){let rawId=String(document.name||"").split("/").pop()||"";try{rawId=decodeURIComponent(rawId)}catch(error){}return{id:rawId,...Object.fromEntries(Object.entries(document.fields||{}).map(([key,value])=>[key,decodeFirestoreValue(value)]))}}
function encodeFirestoreValue(value){if(value instanceof Date)return{timestampValue:value.toISOString()};if(value===null)return{nullValue:null};if(typeof value==="boolean")return{booleanValue:value};if(typeof value==="number")return Number.isInteger(value)?{integerValue:String(value)}:{doubleValue:value};if(Array.isArray(value))return{arrayValue:{values:value.map(encodeFirestoreValue)}};if(value&&typeof value==="object")return{mapValue:{fields:Object.fromEntries(Object.entries(value).map(([key,item])=>[key,encodeFirestoreValue(item)]))}};return{stringValue:String(value??"")}}
async function firestoreRestToken(){if(!authUser||typeof authUser.getIdToken!=="function")throw new Error("Please sign in again before loading Admin data.");return authUser.getIdToken()}
function firestoreRestDocumentUrl(collection,id=""){let project=encodeURIComponent(window.FIREBASE_CONFIG?.projectId||"");return`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/${encodeURIComponent(collection)}${id?`/${encodeURIComponent(id)}`:""}`}
async function firestoreRestList(collection,maxDocuments=200){let token=await firestoreRestToken(),documents=[],pageToken="";while(documents.length<maxDocuments){let url=new URL(firestoreRestDocumentUrl(collection)),remaining=maxDocuments-documents.length;url.searchParams.set("pageSize",String(Math.min(1000,remaining)));if(pageToken)url.searchParams.set("pageToken",pageToken);let response=await fetch(url,{headers:{Authorization:`Bearer ${token}`}}),body=await response.json().catch(()=>({}));if(!response.ok)throw new Error(body.error?.message||`Firestore returned ${response.status}.`);documents.push(...(body.documents||[]).map(decodeFirestoreDocument));pageToken=body.nextPageToken||"";if(!pageToken||!(body.documents||[]).length)break}return documents.slice(0,maxDocuments)}
async function firestoreRestPatch(collection,id,fields){let token=await firestoreRestToken(),url=new URL(firestoreRestDocumentUrl(collection,id));Object.keys(fields).forEach(field=>url.searchParams.append("updateMask.fieldPaths",field));let response=await fetch(url,{method:"PATCH",headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify({fields:Object.fromEntries(Object.entries(fields).map(([key,value])=>[key,encodeFirestoreValue(value)]))})}),body=await response.json().catch(()=>({}));if(!response.ok)throw new Error(body.error?.message||`Firestore returned ${response.status}.`);return decodeFirestoreDocument(body)}
async function loadAdminFirestoreFallback(){let [users,requests,usage]=await Promise.all([firestoreRestList("users",200),firestoreRestList("premiumRequests",200),firestoreRestList("usage",3000)]);users.sort((a,b)=>usageTimestampMs(b.lastActivityAt||b.lastLoginAt)-usageTimestampMs(a.lastActivityAt||a.lastLoginAt));requests=requests.filter(item=>item.status==="pending").sort((a,b)=>usageTimestampMs(b.requestedAt||b.createdAt)-usageTimestampMs(a.requestedAt||a.createdAt));usage.sort((a,b)=>usageTimestampMs(b.createdAt)-usageTimestampMs(a.createdAt));return{users,requests,usage}}
async function approvePremiumWithFirestore(uid){let now=new Date(),adminEmail=canonicalAccountEmail(authUser?.email||"");await Promise.all([firestoreRestPatch("users",uid,{accountType:"premium",premiumStatus:"approved",premiumDecidedAt:now,premiumDecidedBy:adminEmail}),firestoreRestPatch("premiumRequests",uid,{status:"approved",decidedAt:now,decidedBy:adminEmail})]);return{ok:true}}
async function renderAdmin(){
  let requestsBox=$("#premiumRequests"),usersBox=$("#adminUsers"),activityBox=$("#adminActivity"),serviceStatus=$("#adminServiceStatus"),modelButton=$("#testAiModels");
  if(!isAdminEmail(authUser?.email)){requestsBox.innerHTML=`<p class="fine-print">Admin only.</p>`;usersBox.innerHTML="";if(activityBox)activityBox.innerHTML="";return}
  if(isOffline()){requestsBox.innerHTML=`<p class="fine-print">The Admin dashboard needs internet. Your tests and saved progress still work offline.</p>`;usersBox.innerHTML=`<p class="fine-print">Reconnect to load signed-in users.</p>`;if(activityBox)activityBox.innerHTML=`<p class="fine-print">Reconnect to load activity.</p>`;return}
  if(serviceStatus){serviceStatus.classList.add("hidden");serviceStatus.textContent=""}if(modelButton){modelButton.disabled=false;modelButton.title=""}
  requestsBox.innerHTML=`<p class="fine-print">Loading premium requests…</p>`;usersBox.innerHTML=`<p class="fine-print">Loading signed-in users…</p>`;if(activityBox)activityBox.innerHTML=`<p class="fine-print">Loading privacy-safe activity…</p>`;
  try{
    let dashboard=await callFn("adminListDashboard"),usage=dashboard.usage||[],users=dashboard.users||[],requests=dashboard.premiumRequests||[];
    renderAdminLists(users,requests,usage,async uid=>callFn("adminSetPremium",{uid,approved:true}));
  }catch(error){
    console.warn("Admin Function unavailable; trying secure Firestore fallback:",error);
    try{let fallback=await loadAdminFirestoreFallback();if(serviceStatus){serviceStatus.classList.remove("hidden");serviceStatus.innerHTML=`<strong>Backup Admin mode</strong><span>Firebase billing is currently disabled, so Cloud Functions and AI tools are paused. Live account and activity data is loading directly through your admin-only Firestore rules.</span>`}if(modelButton){modelButton.disabled=true;modelButton.title="Cloud Functions are paused while Firebase billing is disabled."}renderAdminLists(fallback.users,fallback.requests,fallback.usage,approvePremiumWithFirestore)}catch(fallbackError){console.error("Admin fallback failed:",fallbackError);let message=String(fallbackError?.message||error?.message||"Admin data unavailable.").replace(/^Firebase:\s*/i,"");if(serviceStatus){serviceStatus.classList.remove("hidden");serviceStatus.innerHTML=`<strong>Firebase service issue</strong><span>Cloud Functions are paused because project billing is disabled, and the secure Firestore backup could not load.</span>`}requestsBox.innerHTML=`<p class="fine-print">Could not load premium requests. ${escapeHtml(message)}</p>`;usersBox.innerHTML=`<p class="fine-print">This is a Firebase service problem—not your internet connection.</p>`;if(activityBox)activityBox.innerHTML=`<p class="fine-print">Activity could not be loaded.</p>`}
  }
}
let adminDashboardCache={users:[],requests:[],usage:[],approve:null};
function usageTimestampMs(value){if(!value)return 0;if(typeof value.toMillis==="function")return value.toMillis();return Number(value.seconds??value._seconds??0)*1000}
function activityCount(items,type=""){return items.filter(item=>!type||item.type===type).reduce((sum,item)=>sum+Math.max(1,Number(item.count)||1),0)}
function activityLabel(type){return({appOpened:"Opened the app",pageViewed:"Viewed a page",testStarted:"Started a test",testCompleted:"Completed a test",testSaved:"Saved and exited a test",testResumed:"Resumed a saved test",worksheetGenerated:"Created a worksheet",worksheetPrinted:"Printed a worksheet",formulaOpened:"Opened the formula sheet",coachOpened:"Opened the Study Coach",aiCoachChat:"Sent a Study Coach message",aiQuestionGeneration:"Generated fresh questions",aiGrading:"Checked equivalent answers"})[type]||String(type||"Used the app")}
function activityDetailText(item){let details=item.details||{},parts=[];if(details.view)parts.push(details.view);if(details.mode)parts.push(details.mode);if(details.topic)parts.push(details.topic);if(details.difficulty)parts.push(details.difficulty);if(details.questionCount)parts.push(`${details.questionCount} questions`);if(details.durationSeconds)parts.push(`${Math.max(1,Math.round(details.durationSeconds/60))} min`);if(details.source&&item.type!=="aiCoachChat")parts.push(details.source);return parts.join(" · ")}
function userUsageTotal(user,type){return Number(user.usageTotals?.[type])||0}
function userFeatureTotal(user,userEvents,type){return Math.max(userUsageTotal(user,type),activityCount(userEvents,type))}
function normalizedActivityRanges(activity={},user={},userEvents=[]){let visibleTotal=activityCount(userEvents),storedTotals=Object.values(user.usageTotals||{}).reduce((sum,value)=>sum+(Number(value)||0),0),day=Math.max(0,Number(activity.day)||0),week=Math.max(day,Number(activity.week)||0),month=Math.max(week,Number(activity.month)||0),year=Math.max(month,Number(activity.year)||0),all=Math.max(year,Number(activity.all)||0,Number(activity.visibleTotal)||0,Number(user.totalActivityCount)||0,storedTotals,visibleTotal);return{day,week,month,year,all}}
function activityWithin(userEvents,type,duration,now=Date.now()){return activityCount(userEvents.filter(item=>item.type===type&&now-usageTimestampMs(item.createdAt)<=duration),type)}
function normalizedTestRanges(activity={},user={},userEvents=[]){let stored=activity.tests||{},day=Math.max(Number(stored.day)||0,activityWithin(userEvents,"testStarted",86400000)),week=Math.max(day,Number(stored.week)||0,activityWithin(userEvents,"testStarted",604800000)),month=Math.max(week,Number(stored.month)||0,activityWithin(userEvents,"testStarted",2592000000)),year=Math.max(month,Number(stored.year)||0,activityWithin(userEvents,"testStarted",31536000000)),all=Math.max(year,Number(stored.all)||0,userUsageTotal(user,"testStarted"),activityCount(userEvents,"testStarted"));return{day,week,month,year,all}}
function renderAdminDashboardData(){
  let {users,requests,usage,approve}=adminDashboardCache,search=String($("#adminUserSearch")?.value||"").toLowerCase().trim(),rangeValue=$("#adminTimeRange")?.value||"2592000000",rangeMs=rangeValue==="all"?Infinity:Number(rangeValue),now=Date.now(),inRange=usage.filter(item=>now-usageTimestampMs(item.createdAt)<=rangeMs),dayUsage=usage.filter(item=>now-usageTimestampMs(item.createdAt)<=86400000),monthUsage=usage.filter(item=>now-usageTimestampMs(item.createdAt)<=2592000000),pending=[...requests],pendingIds=new Set(pending.map(r=>r.uid||r.id));
  users.forEach(user=>{let uid=user.uid||user.id;if(uid&&!pendingIds.has(uid)&&user.premiumStatus==="requested"&&user.accountType!=="premium"){pending.push({...user,uid,status:"requested"});pendingIds.add(uid)}});
  let activeDay=new Set(dayUsage.map(item=>item.uid)).size;
  $("#adminStats").innerHTML=stats([["Signed-in users",users.length],["Active in 24h",activeDay],["Tests in 30d",activityCount(monthUsage,"testCompleted")],["AI usage in 30d",monthUsage.filter(item=>String(item.type).startsWith("ai")).length]]);
  $("#premiumRequests").innerHTML=pending.length?pending.map(request=>`<div class="history-row"><strong>${escapeHtml(request.email||"")}</strong><span>${escapeHtml(request.displayName||request.status||"requested")}</span><button class="soft" data-approve="${escapeHtml(request.uid||request.id)}">Approve</button></div>`).join(""):`<p class="fine-print">No pending requests.</p>`;
  let visibleUsers=users.filter(user=>!search||`${user.email||""} ${user.displayName||""}`.toLowerCase().includes(search));
  $("#adminUsers").innerHTML=visibleUsers.length?visibleUsers.map(user=>{
    let uid=user.uid||user.id,userEvents=usage.filter(item=>item.uid===uid),activityRanges=normalizedActivityRanges(user.activity||{},user,userEvents),testRanges=normalizedTestRanges(user.activity||{},user,userEvents),lastActive=usageTimestampMs(user.lastActivityAt||user.lastLoginAt),needsApproval=user.premiumStatus==="requested"&&user.accountType!=="premium",tests=userFeatureTotal(user,userEvents,"testStarted"),completed=userFeatureTotal(user,userEvents,"testCompleted"),aiCalls=["aiCoachChat","aiQuestionGeneration","aiGrading"].reduce((sum,type)=>sum+userFeatureTotal(user,userEvents,type),0),worksheets=userFeatureTotal(user,userEvents,"worksheetGenerated"),formulaOpens=userFeatureTotal(user,userEvents,"formulaOpened"),coachOpens=userFeatureTotal(user,userEvents,"coachOpened");
    return`<section class="admin-user-card"><div class="admin-user-head"><div><strong>${escapeHtml(user.email||"No email")}</strong><span>${escapeHtml(user.displayName||"")}</span></div><span class="account-pill">${escapeHtml(user.accountType||"basic")}${user.admin?" · admin":""}</span></div><div class="admin-user-meta"><span>Last active: ${lastActive?new Date(lastActive).toLocaleString():"No activity yet"}</span><span>Joined: ${usageTimestampMs(user.createdAt)?new Date(usageTimestampMs(user.createdAt)).toLocaleDateString():"—"}</span></div><div class="admin-period-heading"><strong>Tests started</strong><span>Actual tests—not page views or button activity</span></div><div class="admin-period-grid"><span><b>${testRanges.day}</b>24h</span><span><b>${testRanges.week}</b>7d</span><span><b>${testRanges.month}</b>30d</span><span><b>${testRanges.year}</b>1y</span><span><b>${testRanges.all}</b>all</span></div><p class="admin-action-summary"><strong>${activityRanges.day}</strong> app actions in 24h · <strong>${activityRanges.all}</strong> recorded all-time <span>App actions include page views, app opens, test actions, formula-sheet opens, worksheets, and Study Coach use.</span></p><div class="admin-feature-chips"><span>Tests started: ${tests}</span><span>Completed: ${completed}</span><span>AI uses: ${aiCalls}</span><span>Worksheets: ${worksheets}</span><span>Formula opens: ${formulaOpens}</span><span>Coach opens: ${coachOpens}</span></div>${needsApproval?`<button class="soft" data-approve="${escapeHtml(uid)}">Approve Premium</button>`:""}</section>`;
  }).join(""):`<p class="fine-print">No accounts match that search.</p>`;
  let visibleActivity=inRange.filter(item=>!search||`${item.email||""} ${item.details?.topic||""} ${activityLabel(item.type)}`.toLowerCase().includes(search)).slice(0,250);
  $("#adminActivity").innerHTML=visibleActivity.length?visibleActivity.map(item=>`<div class="admin-activity-row"><span class="activity-dot" aria-hidden="true"></span><div><strong>${escapeHtml(activityLabel(item.type))}</strong><span>${escapeHtml(item.email||"Unknown account")}${activityDetailText(item)?` · ${escapeHtml(activityDetailText(item))}`:""}</span></div><time>${usageTimestampMs(item.createdAt)?new Date(usageTimestampMs(item.createdAt)).toLocaleString():"Just now"}</time></div>`).join(""):`<p class="fine-print">No activity in this time range.</p>`;
  $$("[data-approve]").forEach(button=>button.onclick=async()=>{button.disabled=true;await approve(button.dataset.approve);toast("Premium approved.");renderAdmin()});
}
function renderAdminLists(users,requests,usage,approve){adminDashboardCache={users,requests,usage,approve};renderAdminDashboardData();if($("#adminUserSearch"))$("#adminUserSearch").oninput=renderAdminDashboardData;if($("#adminTimeRange"))$("#adminTimeRange").onchange=renderAdminDashboardData}
function applyProfile(){let p=data.profile;applyTheme(p.theme);$("#studentName").value=p.name||"";$("#voiceMode").value=p.voice||"bestie";$("#planLength").value=p.plan||"4";$("#themeSelect").value=p.theme||"lavender";$("#examMode").value=p.examMode||"adaptive";$("#topicSelect").value=p.topic||"Functions";$("#topicDifficulty").value=p.topicDifficulty||"Warm-up";$("#topicQuestionCount").value=p.topicQuestionCount||"10";$("#topicTestMinutes").value=p.topicTestMinutes||"30";syncVoiceUI();updateSetupMode();syncFeedbackSettings()}
function getFocus(){if(!data.history.length)return"Diagnostic mix";let topics=overallTopicPerformance(data.history);return Object.entries(topics).sort((a,b)=>a[1].percent-b[1].percent)[0]?.[0]||"Mixed review"}
function allTopics(){return [...new Set(QUESTIONS.map(q=>q.topic))]}
function chooseQuestions(){data=shapeData(data);let topics=allTopics(),weak=getFocus(),focus=topics.includes(weak)?weak:topics[data.generatorLog.sessionCounter%topics.length],levels=["Warm-up","Easy","Medium","Honors"],questions=[];questions.push(...chooseTopicQuestions(focus,3,levels[data.generatorLog.sessionCounter%levels.length],{remember:false}));for(let i=0;questions.length<10&&i<topics.length*2;i++){let topic=topics[(i+data.generatorLog.sessionCounter)%topics.length];questions.push(...chooseTopicQuestions(topic,1,levels[i%levels.length],{remember:false}))}let unique=[],seen=new Set();questions.forEach(q=>{let key=questionKey(q);if(!seen.has(key)&&unique.length<10){seen.add(key);unique.push(q)}});rememberQuestionSet(unique);return unique}
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
const DIFFICULTY_LEVELS=["Warm-up","Easy","Medium","Honors"];
function difficultyIndex(level){let i=DIFFICULTY_LEVELS.indexOf(level);return i<0?0:i}
function shiftDifficulty(level,delta){return DIFFICULTY_LEVELS[Math.max(0,Math.min(DIFFICULTY_LEVELS.length-1,difficultyIndex(level)+delta))]}
function difficultyNumberCap(topic,level){let rank=difficultyIndex(level),caps=[80,120,250,500];if(topic==="Radicals")caps=[50,90,160,225];if(topic==="Exponential Functions"||topic==="Logarithms")caps=[80,160,250,400];if(topic==="Trigonometry")caps=[180,360,540,720];return caps[rank]||250}
function questionHasFriendlyNumbers(q){let nums=String(q.prompt||"").match(/-?\d+(?:\.\d+)?/g)?.map(Number).filter(Number.isFinite)||[],cap=difficultyNumberCap(q.topic,q.difficulty);return nums.every(n=>Math.abs(n)<=cap)}
function piAnswer(degrees){let common=gcd(Math.abs(degrees),180),num=Math.abs(degrees)/common,den=180/common,sign=degrees<0?"-":"";return den===1?`${sign}${num===1?"":num}pi`:`${sign}${num===1?"":num}pi/${den}`}
function generatedTopicQuestion(topic,i,difficulty){
  const level=difficulty||["Warm-up","Easy","Medium","Honors"][[0,1,2,3][Math.min(3,Math.floor(i%8/2))]],boost={ "Warm-up":0, Easy:1, Medium:2, Honors:3 }[level]||0;
  i=i+boost*7;
  const n=i+1,id=`generated-${topic}-${Date.now()}-${i}`,base={id,topic,difficulty:level,type:"text"};
  const sign=v=>v<0?`- ${Math.abs(v)}`:`+ ${v}`;
  const improved=improvedTopicQuestion(topic,i,level,base,sign);
  if(improved)return improved;
  if(topic==="Functions"){
    let a=2+i%7,b=((Math.floor(i/7)+i*2)%13)-6,x=1+((Math.floor(i/91)+i*3)%9),answer=a*x+b;
    if(level==="Honors"){answer=a*x*x+b;return{...base,prompt:`If f(x) = ${a}x^2 ${sign(b)}, find f(${x}).`,answer:[String(answer),`f(${x})=${answer}`],lesson:"Substitute the input for x, square it first, then multiply and add.",explanation:`f(${x})=${a}(${x})^2 ${sign(b)}=${answer}.`,mistake:"Substitution error"}}
    if(i%3===1){answer=a*(x+b);return{...base,prompt:`If f(x) = ${a}(x ${sign(b)}), find f(${x}).`,answer:[String(answer),`f(${x})=${answer}`],lesson:"Function notation means substitute the input for x, then simplify what is inside parentheses first.",explanation:`f(${x})=${a}(${x} ${sign(b)})=${answer}.`,mistake:"Substitution error"}}
    return{...base,prompt:`If f(x) = ${a}x ${sign(b)}, find f(${x}).`,answer:[String(answer),`f(${x})=${answer}`],lesson:"Function notation means substitute the given input for x, then simplify using order of operations.",explanation:`Substitute ${x}: ${a}(${x}) ${sign(b)} = ${answer}.`,mistake:"Substitution error"};
  }
  if(topic==="Quadratics"){
    let r1=1+i%12,r2=-(1+((Math.floor(i/12)*5+i*7)%12)),sum=r1+r2,product=r1*r2,mid=-sum;
    return{...base,prompt:`Solve x^2 ${sign(mid)}x ${sign(product)} = 0. Give both solutions.`,answer:[`${r1},${r2}`,`${r2},${r1}`,`x=${r1},x=${r2}`,`x=${r2},x=${r1}`],lesson:"Factor the quadratic, then set each factor equal to zero.",explanation:`It factors as (x-${r1})(x${r2<0?"+":"-"}${Math.abs(r2)}), so x=${r1} or x=${r2}.`,mistake:"Factoring error"};
  }
  if(topic==="Complex Numbers"){
    let exponent=5+(i*7)%120,cycle=["1","i","-1","-i"],answer=cycle[exponent%4],form=Math.floor(i/120)%3;
    if(form===1)return{...base,type:"mc",prompt:`Find the value of i^${exponent}.`,choices:["1","-1","i","-i"],answer,lesson:"Powers of i repeat every four: 1, i, -1, -i. Use the exponent's remainder after division by 4.",explanation:`${exponent} has remainder ${exponent%4} when divided by 4, so the value is ${answer}.`,mistake:"Power cycle error"};
    if(form===2)return{...base,type:"mc",prompt:`Simplify the imaginary number power i^${exponent}.`,choices:["1","-1","i","-i"],answer,lesson:"Powers of i repeat every four: 1, i, -1, -i. Use the exponent's remainder after division by 4.",explanation:`${exponent} has remainder ${exponent%4} when divided by 4, so the value is ${answer}.`,mistake:"Power cycle error"};
    return{...base,type:"mc",prompt:`Simplify i^${exponent}.`,choices:["1","-1","i","-i"],answer,lesson:"Powers of i repeat every four: 1, i, -1, -i. Use the exponent's remainder after division by 4.",explanation:`${exponent} has remainder ${exponent%4} when divided by 4, so the value is ${answer}.`,mistake:"Power cycle error"};
  }
  if(topic==="Polynomials"){
    let a=1+i%9,b=((Math.floor(i/9)*2+i*3)%11)-5,c=1+(Math.floor(i/99)+i)%9,answer=a*a+b*a+c;
    return{...base,prompt:`Find the remainder when p(x)=x^2 ${sign(b)}x + ${c} is divided by x-${a}.`,answer:[String(answer)],lesson:"The Remainder Theorem says the remainder after dividing p(x) by x-a is p(a).",explanation:`p(${a})=${a}^2 ${sign(b)}(${a})+${c}=${answer}.`,mistake:"Remainder Theorem error"};
  }
  if(topic==="Rational Functions"){
    let a=2+i%13,b=1+((Math.floor(i/13)+i*3)%9),form=Math.floor(i/117)%4;
    if(form===1){let answer=`x-${a}`;return{...base,type:"mc",prompt:`Simplify (x^2-${a*a})/(x+${a}), where x cannot equal -${a}.`,choices:uniqueChoices(answer,[`x+${a}`,`x^2+${a}`,"1",`x^2-${a}`]),answer,lesson:"Factor a difference of squares: x^2-a^2=(x-a)(x+a), then cancel the common factor while keeping the restriction.",explanation:`x^2-${a*a}=(x-${a})(x+${a}), so the simplified expression is x-${a}.`,mistake:"Factoring or restriction error"}};
    if(form===2){let answer=`x+${b}`;return{...base,type:"mc",prompt:`Simplify ((x-${a})(x+${b}))/(x-${a}), where x cannot equal ${a}.`,choices:uniqueChoices(answer,[`x-${a}`,`x+${a}`,"1",`x-${b}`]),answer,lesson:"Cancel only common factors, not random terms. Keep the value that made the canceled factor zero as a restriction.",explanation:`The factor x-${a} cancels, leaving x+${b}.`,mistake:"Factoring or restriction error"}};
    if(form===3){let answer=`x-${b}`;return{...base,type:"mc",prompt:`After simplifying ((x+${a})(x-${b}))/(x+${a}), what expression remains?`,choices:uniqueChoices(answer,[`x+${a}`,`x+${b}`,"1",`x-${a}`]),answer,lesson:"Cancel only common factors, not random terms.",explanation:`The factor x+${a} cancels, leaving x-${b}.`,mistake:"Factoring or restriction error"}};
    {let answer=`x+${a}`;return{...base,type:"mc",prompt:`Simplify (x^2-${a*a})/(x-${a}), where x cannot equal ${a}.`,choices:uniqueChoices(answer,[`x-${a}`,`x^2+${a}`,"1",`x^2-${a}`]),answer,lesson:"Factor a difference of squares: x^2-a^2=(x-a)(x+a), then cancel the common factor while keeping the restriction.",explanation:`x^2-${a*a}=(x-${a})(x+${a}), so the simplified expression is x+${a}.`,mistake:"Factoring or restriction error"}};
  }
  if(topic==="Radicals"){
    let squareFree=[2,3,5,6,7,10,11,13,14,15,17,19][(i*5)%12],coefficient=2+(i%9),radicand=coefficient*coefficient*squareFree,form=Math.floor(i/12)%4,outside=1+(Math.floor(i/48)%4);
    if(level==="Easy"){squareFree=[2,3,5,6,7][i%5];coefficient=2+(Math.floor(i/5)%5);radicand=coefficient*coefficient*squareFree;form=Math.floor(i/25)%2;outside=1}
    if(form===1)return{...base,prompt:`Write sqrt(${radicand}) in simplest radical form.`,answer:[`${coefficient}sqrt(${squareFree})`,`${coefficient}sqrt${squareFree}`],lesson:"Find the largest perfect-square factor, take its square root outside, and leave the square-free factor inside.",explanation:`${radicand}=${coefficient*coefficient}*${squareFree}, so sqrt(${radicand})=${coefficient}sqrt(${squareFree}).`,mistake:"Radical simplification"};
    if(form===2)return{...base,prompt:`Simplify ${outside}sqrt(${radicand}).`,answer:[`${outside*coefficient}sqrt(${squareFree})`,`${outside*coefficient}sqrt${squareFree}`],lesson:"Simplify the radical first, then multiply by the number outside.",explanation:`sqrt(${radicand})=${coefficient}sqrt(${squareFree}), then ${outside}*${coefficient}=${outside*coefficient}.`,mistake:"Radical simplification"};
    if(form===3)return{...base,prompt:`Simplify sqrt(${outside*outside*radicand})/${outside}.`,answer:[`${coefficient}sqrt(${squareFree})`,`${coefficient}sqrt${squareFree}`],lesson:"Simplify the square root first, then divide by the outside number.",explanation:`sqrt(${outside*outside*radicand})=${outside*coefficient}sqrt(${squareFree}), and dividing by ${outside} leaves ${coefficient}sqrt(${squareFree}).`,mistake:"Radical simplification"};
    return{...base,prompt:`Simplify sqrt(${radicand}).`,answer:[`${coefficient}sqrt(${squareFree})`,`${coefficient}sqrt${squareFree}`],lesson:"Find the largest perfect-square factor, take its square root outside, and leave the square-free factor inside.",explanation:`${radicand}=${coefficient*coefficient}*${squareFree}, so sqrt(${radicand})=${coefficient}sqrt(${squareFree}).`,mistake:"Radical simplification"};
  }
  if(topic==="Exponential Functions"){
    let bases=[2,3,4,5],baseNum=bases[i%bases.length],exponent=2+(Math.floor(i/4)%4),value=baseNum**exponent,coef=2+(Math.floor(i/64)+i)%4,shift=1+(Math.floor(i/16)%3),form=Math.floor(i/48)%4;
    if(form===1)return{...base,prompt:`Solve ${coef}*${baseNum}^x = ${coef*value}.`,answer:[String(exponent),`x=${exponent}`],lesson:"First divide away the coefficient, then match powers with the same base.",explanation:`Divide by ${coef}: ${baseNum}^x=${value}. Since ${baseNum}^${exponent}=${value}, x=${exponent}.`,mistake:"Exponent rule error"};
    if(form===2)return{...base,prompt:`Solve ${baseNum}^(x+${shift}) = ${baseNum**(exponent+shift)}.`,answer:[String(exponent),`x=${exponent}`],lesson:"When the bases match, set the exponents equal and solve the small equation.",explanation:`x+${shift}=${exponent+shift}, so x=${exponent}.`,mistake:"Exponent equation error"};
    if(form===3)return{...base,prompt:`Solve ${baseNum}^(x-${shift}) = ${baseNum**exponent}.`,answer:[String(exponent+shift),`x=${exponent+shift}`],lesson:"When the bases match, set the exponents equal and solve the small equation.",explanation:`x-${shift}=${exponent}, so x=${exponent+shift}.`,mistake:"Exponent equation error"};
    return{...base,prompt:`Solve ${baseNum}^x = ${value}.`,answer:[String(exponent),`x=${exponent}`],lesson:"This is exponential because x is in the exponent. Write both sides with the same base, then set the exponents equal.",explanation:`${value}=${baseNum}^${exponent}, so x=${exponent}.`,mistake:"Exponent rule error"};
  }
  if(topic==="Logarithms"){
    let bases=[2,3,4,5],baseNum=bases[i%bases.length],exponent=2+(Math.floor(i/4)%4),value=baseNum**exponent,form=Math.floor(i/16)%8;
    if(level==="Warm-up"){baseNum=bases[i%bases.length];exponent=2+(Math.floor(i/4)%4);value=baseNum**exponent}
    if(form===1)return{...base,prompt:`Solve log base ${baseNum} of x = ${exponent}.`,answer:[String(value),`x=${value}`],lesson:"A log is asking for an exponent. If log base a of b = c, then a^c=b.",explanation:`${baseNum}^${exponent}=${value}, so x=${value}.`,mistake:"Logarithm meaning error"};
    if(form===2){let answer=`${baseNum}^${exponent}=${value}`;return{...base,type:"mc",prompt:`Which equation matches log base ${baseNum} of ${value} = ${exponent}?`,choices:uniqueChoices(answer,[`${exponent}^${baseNum}=${value}`,`${value}^${baseNum}=${exponent}`,`${baseNum}^${value}=${exponent}`,`${value}^${exponent}=${baseNum}`,`${exponent}^${value}=${baseNum}`]),answer,lesson:"log base a of b = c means a^c=b.",explanation:`The base is ${baseNum}, the exponent is ${exponent}, and the result is ${value}.`,mistake:"Log form confusion"}};
    if(form===3)return{...base,prompt:`Evaluate log base ${baseNum} of ${value*baseNum}, then subtract 1.`,answer:[String(exponent),`${exponent}`],lesson:"A logarithm asks what exponent makes the base reach the number.",explanation:`${value*baseNum}=${baseNum}^${exponent+1}, so the power is ${exponent+1}. Then ${exponent+1}-1=${exponent}.`,mistake:"Logarithm meaning error"};
    if(form===4)return{...base,prompt:`Rewrite ${baseNum}^${exponent} = ${value} in logarithmic form.`,answer:[`log_${baseNum}(${value})=${exponent}`,`log base ${baseNum} of ${value} = ${exponent}`],lesson:"Exponential form a^c=b matches logarithmic form log base a of b = c.",explanation:`The base is ${baseNum}, the result is ${value}, and the exponent is ${exponent}, so log base ${baseNum} of ${value} = ${exponent}.`,mistake:"Log form confusion"};
    if(form===5)return{...base,prompt:`Solve log base ${baseNum} of ${value} = x.`,answer:[String(exponent),`x=${exponent}`],lesson:"A logarithm asks what exponent is needed.",explanation:`${baseNum}^${exponent}=${value}, so x=${exponent}.`,mistake:"Logarithm meaning error"};
    if(form===6)return{...base,prompt:`What exponent makes ${baseNum}^x = ${value}? Write the log value.`,answer:[String(exponent),`log_${baseNum}(${value})=${exponent}`],lesson:"This is the same idea as log base a of b: find the exponent.",explanation:`${baseNum}^${exponent}=${value}, so the log value is ${exponent}.`,mistake:"Logarithm meaning error"};
    if(form===7)return{...base,prompt:`Evaluate log base ${baseNum} of ${value/baseNum}, then add 1.`,answer:[String(exponent),`${exponent}`],lesson:"Use the power that matches the number inside the log, then follow the extra operation.",explanation:`${value/baseNum}=${baseNum}^${exponent-1}, so the log is ${exponent-1}. Then ${exponent-1}+1=${exponent}.`,mistake:"Logarithm meaning error"};
    return{...base,prompt:`What is log base ${baseNum} of ${value}? Translation: ${baseNum} to what power equals ${value}?`,answer:[String(exponent),`log_${baseNum}(${value})=${exponent}`],lesson:"A logarithm asks what exponent is needed. log base a of b means: a to what power equals b?",explanation:`${baseNum}^${exponent}=${value}, so the answer is ${exponent}.`,mistake:"Logarithm meaning error"};
  }
  if(topic==="Sequences"){
    let first=1+(i*2)%8,difference=2+i%5,term=4+(i*3)%7,answer=first+(term-1)*difference;
    return{...base,prompt:`Find term ${term} of the arithmetic sequence with a1=${first} and common difference d=${difference}.`,answer:[String(answer),`a${term}=${answer}`],lesson:"Use a_n=a1+(n-1)d for an arithmetic sequence.",explanation:`a${term}=${first}+(${term}-1)(${difference})=${answer}.`,mistake:"Sequence formula error"};
  }
  if(topic==="Systems"){
    let x=1+i%8,y=2+(Math.floor(i/8)+i*3)%9,m1=1+(Math.floor(i/72)+i)%3,m2=-(1+((Math.floor(i/24)+i)%3)),b1=y-m1*x,b2=y-m2*x;
    return{...base,prompt:`Solve the system y=${m1}x ${sign(b1)} and y=${m2}x ${sign(b2)}. Give the ordered pair.`,answer:[`(${x},${y})`,`${x},${y}`],lesson:"Set the two expressions for y equal, solve for x, and substitute to find y.",explanation:`The two equations are equal at x=${x}; substituting gives y=${y}. The solution is (${x}, ${y}).`,mistake:"System solving error"};
  }
  if(topic==="Trigonometry"){
    let raw=15*(1+(i%47)),degrees=raw,common=gcd(Math.abs(degrees),180),num=degrees/common,den=180/common,answer=den===1?`${num===1?"":num}pi`:`${num===1?"":num}pi/${den}`,form=Math.floor(i/47)%3;
    if(form===1)return{...base,prompt:`Convert -${raw} degrees to radians.`,answer:[answer.startsWith("-")?answer:`-${answer}`],lesson:"Multiply degrees by pi/180, then reduce the fraction. Keep the negative sign if the angle is negative.",explanation:`-${raw}*pi/180 simplifies to ${answer.startsWith("-")?answer:`-${answer}`}.`,mistake:"Degree/radian conversion"};
    if(form===2)return{...base,prompt:`Convert ${raw+360} degrees to radians.`,answer:[`${(raw+360)/gcd(raw+360,180)===1?"":(raw+360)/gcd(raw+360,180)}pi/${180/gcd(raw+360,180)}`.replace("/1","")],lesson:"Multiply degrees by pi/180, then reduce the fraction.",explanation:`${raw+360}*pi/180 simplifies after reducing the fraction.`,mistake:"Degree/radian conversion"};
    return{...base,prompt:`Convert ${degrees} degrees to radians.`,answer:[answer],lesson:"Multiply degrees by pi/180, then reduce the fraction.",explanation:`${degrees}*pi/180 simplifies to ${answer}.`,mistake:"Degree/radian conversion"};
  }
  if(topic==="Functions"){
    let a=2+i%4,b=(i%7)-3,x=1+i%6,answer=a*x+b;
    return{...base,prompt:`If f(x) = ${a}x ${b<0?"−":"+"} ${Math.abs(b)}, find f(${x}).`,answer:[String(answer),`f(${x})=${answer}`],lesson:"Function notation means substitute the given input for x, then simplify using order of operations.",explanation:`Substitute ${x}: ${a}(${x}) ${b<0?"−":"+"} ${Math.abs(b)} = ${answer}.`,mistake:"Substitution error"};
  }
  if(topic==="Quadratics"){
    let r1=1+i%5,r2=-(1+(i*2)%5),sum=r1+r2,product=r1*r2,mid=-sum;
    return{...base,prompt:`Solve x² ${mid<0?"−":"+"} ${Math.abs(mid)}x ${product<0?"−":"+"} ${Math.abs(product)} = 0. Give both solutions.`,answer:[`${r1},${r2}`,`${r2},${r1}`,`x=${r1},x=${r2}`,`x=${r2},x=${r1}`],lesson:"Factor the quadratic into (x−r₁)(x−r₂), then set each factor equal to zero.",explanation:`It factors as (x−${r1})(x${r2<0?"+":"−"}${Math.abs(r2)}), so x=${r1} or x=${r2}.`,mistake:"Factoring error"};
  }
  if(topic==="Complex Numbers"){
    let exponent=7+i*3,cycle=["1","i","−1","−i"],answer=cycle[exponent%4];
    return{...base,type:"mc",prompt:`Simplify i${String(exponent).split("").map(d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("")}.`,choices:["1","−1","i","−i"],answer,lesson:"Powers of i repeat every four: 1, i, −1, −i. Use the exponent's remainder after division by 4.",explanation:`${exponent} has remainder ${exponent%4} when divided by 4, so the value is ${answer}.`,mistake:"Power cycle error"};
  }
  if(topic==="Polynomials"){
    let a=1+i%5,b=(i%7)-3,c=1+i%5,answer=a*a+b*a+c;
    return{...base,prompt:`Find the remainder when p(x)=x² ${b<0?"−":"+"} ${Math.abs(b)}x + ${c} is divided by x−${a}.`,answer:[String(answer)],lesson:"The Remainder Theorem says the remainder after dividing p(x) by x−a is p(a).",explanation:`p(${a})=${a}² ${b<0?"−":"+"} ${Math.abs(b)}(${a})+${c}=${answer}.`,mistake:"Remainder Theorem error"};
  }
  if(topic==="Rational Functions"){
    let a=2+i%7;
    let answer=`x+${a}`;return{...base,type:"mc",prompt:`Simplify (x²−${a*a})/(x−${a}), where x≠${a}.`,choices:uniqueChoices(answer,[`x−${a}`,`x²+${a}`,"1",`x²−${a}`]),answer,lesson:"Factor a difference of squares: x²−a²=(x−a)(x+a), then cancel the common factor while keeping the restriction.",explanation:`x²−${a*a}=(x−${a})(x+${a}), so the simplified expression is x+${a}.`,mistake:"Factoring or restriction error"};
  }
  if(topic==="Radicals"){
    let squareFree=[2,3,5,6,7,10][i%6],coefficient=2+i%5,radicand=coefficient*coefficient*squareFree;
    return{...base,prompt:`Simplify √${radicand}.`,answer:[`${coefficient}√${squareFree}`,`${coefficient}sqrt(${squareFree})`,`${coefficient}sqrt${squareFree}`],lesson:"Find the largest perfect-square factor, take its square root outside, and leave the square-free factor inside.",explanation:`${radicand}=${coefficient*coefficient}·${squareFree}, so √${radicand}=${coefficient}√${squareFree}.`,mistake:"Radical simplification"};
  }
  if(topic==="Exponential Functions"){
    let exponent=2+i%4,baseNum=2+i%2,value=baseNum**exponent;
    return{...base,prompt:`Solve ${baseNum}ˣ = ${value}.`,answer:[String(exponent),`x=${exponent}`],lesson:"This is exponential because x is in the exponent. Write both sides with the same base, then set the exponents equal.",explanation:`${value}=${baseNum}^${exponent}, so x=${exponent}.`,mistake:"Exponent rule error"};
  }
  if(topic==="Logarithms"){
    let exponent=2+i%4,baseNum=2+i%2,value=baseNum**exponent;
    return{...base,prompt:`What is log base ${baseNum} of ${value}? Translation: ${baseNum} to what power equals ${value}?`,answer:[String(exponent),`log_${baseNum}(${value})=${exponent}`],lesson:`A logarithm asks “what exponent?” Rewrite log base ${baseNum} of ${value}=x as ${baseNum}ˣ=${value}.`,explanation:`${baseNum}^${exponent}=${value}, so the answer is ${exponent}.`,mistake:"Logarithm meaning error"};
  }
  if(topic==="Sequences"){
    let first=1+i%6,difference=2+i%4,term=4+i%5,answer=first+(term-1)*difference;
    return{...base,prompt:`Find term ${term} of the arithmetic sequence with a₁=${first} and common difference d=${difference}.`,answer:[String(answer),`a${term}=${answer}`],lesson:"Use aₙ=a₁+(n−1)d for an arithmetic sequence.",explanation:`a${term}=${first}+(${term}−1)(${difference})=${answer}.`,mistake:"Sequence formula error"};
  }
  if(topic==="Systems"){
    let x=1+i%5,y=2+(i*2)%7,m1=1+i%2,m2=-(1+(i%2)),b1=y-m1*x,b2=y-m2*x;
    return{...base,prompt:`Solve the system y=${m1}x ${b1<0?"−":"+"} ${Math.abs(b1)} and y=${m2}x + ${b2}. Give the ordered pair.`,answer:[`(${x},${y})`,`${x},${y}`],lesson:"Set the two expressions for y equal, solve for x, and substitute to find y.",explanation:`The two equations are equal at x=${x}; substituting gives y=${y}. The solution is (${x}, ${y}).`,mistake:"System solving error"};
  }
  let degrees=[30,45,60,90,120,135,150][i%7],common=gcd(degrees,180),num=degrees/common,den=180/common,answer=den===1?`${num===1?"":num}π`:`${num===1?"":num}π/${den}`;
  return{...base,prompt:`Convert ${degrees}° to radians.`,answer:[answer,`${num===1?"":num}pi/${den}`,den===1?`${num}pi`:answer],lesson:"Multiply degrees by π/180, then reduce the fraction.",explanation:`${degrees}·π/180 simplifies to ${answer}.`,mistake:"Degree/radian conversion"};
}
function improvedTopicQuestion(topic,i,level,base,sign){
  const rank=difficultyIndex(level),pick=(arr,m=1)=>arr[Math.abs(Math.floor(i*m))%arr.length],radicalAnswers=(coef,sf)=>[`${coef}sqrt(${sf})`,`${coef}sqrt${sf}`,`${coef}√${sf}`];
  if(topic==="Functions"){
    let a=1+(i%3),b=(Math.floor(i/3)%7)-3,x=1+(Math.floor(i/21)%5),c=(Math.floor(i/105)%5)-2,answer=a*x+b;
    if(rank===0)return{...base,prompt:`If f(x) = ${a}x ${sign(b)}, find f(${x}).`,answer:[String(answer),`f(${x})=${answer}`],lesson:"Function notation means plug the input number in for x, then simplify.",explanation:`f(${x})=${a}(${x}) ${sign(b)} = ${answer}.`,mistake:"Substitution error"};
    if(rank===1){answer=a*(x+b);return{...base,prompt:`If f(x) = ${a}(x ${sign(b)}), find f(${x}).`,answer:[String(answer),`f(${x})=${answer}`],lesson:"Plug in the input, simplify inside parentheses first, then multiply.",explanation:`f(${x})=${a}(${x} ${sign(b)})=${answer}.`,mistake:"Substitution error"}}
    if(rank===2){answer=a*x*x+b;return{...base,prompt:`If f(x) = ${a}x^2 ${sign(b)}, find f(${x}).`,answer:[String(answer),`f(${x})=${answer}`],lesson:"Substitute first, square the input, then multiply and add.",explanation:`f(${x})=${a}(${x})^2 ${sign(b)}=${answer}.`,mistake:"Substitution error"}}
    answer=a*(x+c)+b;return{...base,prompt:`If f(x) = ${a}x ${sign(b)} and g(x) = x ${sign(c)}, find f(g(${x})).`,answer:[String(answer),`f(g(${x}))=${answer}`],lesson:"For a composition, find g(input) first, then plug that result into f.",explanation:`g(${x})=${x} ${sign(c)}=${x+c}. Then f(${x+c})=${a}(${x+c}) ${sign(b)}=${answer}.`,mistake:"Function composition error"};
  }
  if(topic==="Quadratics"){
    let r1=1+(i%5),r2=1+(Math.floor(i/5)%5);
    if(rank===0){let sum=r1+r2,product=r1*r2;return{...base,prompt:`Solve x^2 - ${sum}x + ${product} = 0.`,answer:[`${r1},${r2}`,`${r2},${r1}`,`x=${r1},x=${r2}`,`x=${r2},x=${r1}`],lesson:"Factor into two parentheses, then set each factor equal to zero.",explanation:`x^2 - ${sum}x + ${product} = (x-${r1})(x-${r2}), so x=${r1} or x=${r2}.`,mistake:"Factoring error"}}
    r2=-(1+(Math.floor(i/5)%5));let sum=r1+r2,product=r1*r2,mid=-sum;
    if(rank<=2)return{...base,prompt:`Solve x^2 ${sign(mid)}x ${sign(product)} = 0. Give both solutions.`,answer:[`${r1},${r2}`,`${r2},${r1}`,`x=${r1},x=${r2}`,`x=${r2},x=${r1}`],lesson:"Find two numbers that multiply to the constant and add to the middle coefficient.",explanation:`It factors as (x-${r1})(x${r2<0?"+":"-"}${Math.abs(r2)}), so x=${r1} or x=${r2}.`,mistake:"Factoring error"};
    let a=2+(i%2),b=2+(Math.floor(i/2)%5),c=3+(Math.floor(i/10)%5),disc=b*b-4*a*c,ans=disc>0?"2":disc===0?"1":"0";return{...base,prompt:`How many real solutions does ${a}x^2 + ${b}x + ${c} = 0 have?`,answer:[ans,ans==="0"?"no real solutions":`${ans} real solutions`],lesson:"Use the discriminant b^2-4ac. Positive means 2 real solutions, zero means 1, negative means 0.",explanation:`The discriminant is ${b}^2 - 4(${a})(${c}) = ${disc}, so there are ${ans} real solutions.`,mistake:"Discriminant error"};
  }
  if(topic==="Complex Numbers"){
    let exponents=[[2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],[18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33],[34,41,58,63,74,85,96,107,118,129,140,151],[162,173,184,195,206,217,228,239,250,261,272,283]][rank],exponent=pick(exponents),cycle=["1","i","-1","-i"],answer=cycle[exponent%4];
    if(rank<=1)return{...base,type:"mc",prompt:`Simplify i^${exponent}.`,choices:["1","-1","i","-i"],answer,lesson:"Powers of i repeat every four: 1, i, -1, -i. Use the exponent's remainder after division by 4.",explanation:`${exponent} has remainder ${exponent%4} when divided by 4, so the value is ${answer}.`,mistake:"Power cycle error"};
    if(rank===2){let k=2+(i%5),value=answer==="1"?String(k):answer==="-1"?String(-k):answer==="i"?`${k}i`:`-${k}i`;return{...base,prompt:`Simplify ${k}i^${exponent}.`,answer:[value],lesson:"Simplify the power of i first, then multiply by the coefficient.",explanation:`i^${exponent}=${answer}, so ${k}i^${exponent}=${value}.`,mistake:"Power cycle error"}}
    let a=1+(i%4),b=1+(Math.floor(i/4)%4),c=1+(Math.floor(i/16)%4),d=1+(Math.floor(i/64)%4),real=a*c-b*d,imag=a*d+b*c;return{...base,prompt:`Multiply (${a}+${b}i)(${c}+${d}i).`,answer:[`${real}+${imag}i`,`${real} + ${imag}i`],lesson:"Multiply like binomials, then replace i^2 with -1 and combine like terms.",explanation:`Real part: ${a*c}-${b*d}=${real}. Imaginary part: ${a*d}+${b*c}=${imag}.`,mistake:"Complex multiplication error"};
  }
  if(topic==="Polynomials"){
    let a=1+(i%5),b=(Math.floor(i/5)%7)-3,c=1+(Math.floor(i/35)%6),answer=a*a+b*a+c;
    if(rank===0)return{...base,prompt:`Evaluate p(${a}) if p(x)=x^2 ${sign(b)}x + ${c}.`,answer:[String(answer)],lesson:"Plug the number in for x and simplify.",explanation:`p(${a})=${a}^2 ${sign(b)}(${a})+${c}=${answer}.`,mistake:"Polynomial evaluation error"};
    if(rank<=2)return{...base,prompt:`Find the remainder when p(x)=x^2 ${sign(b)}x + ${c} is divided by x-${a}.`,answer:[String(answer)],lesson:"The Remainder Theorem says the remainder after dividing p(x) by x-a is p(a).",explanation:`p(${a})=${a}^2 ${sign(b)}(${a})+${c}=${answer}.`,mistake:"Remainder Theorem error"};
    let root=1+(i%4);return{...base,type:"mc",prompt:`At x=${root}, a polynomial has a zero with even multiplicity. What does the graph do there?`,choices:uniqueChoices("Touches and turns",["Crosses the x-axis","Has no x-intercept","Becomes a vertical asymptote"]),answer:"Touches and turns",lesson:"Even multiplicity means the graph touches the x-axis and turns around. Odd multiplicity means it crosses.",explanation:`Because the multiplicity is even, the graph touches and turns at x=${root}.`,mistake:"Multiplicity confusion"};
  }
  if(topic==="Rational Functions"){
    let a=2+(i%5),b=1+(Math.floor(i/5)%5);
    if(rank===0){let answer=`x+${b}`;return{...base,type:"mc",prompt:`Simplify ((x+${a})(x+${b}))/(x+${a}), where x cannot equal -${a}.`,choices:uniqueChoices(answer,[`x+${a}`,`x-${b}`,"1",`x+${a+b}`]),answer,lesson:"Cancel the matching factor from the top and bottom.",explanation:`The factor x+${a} cancels, leaving x+${b}.`,mistake:"Canceling error"}}
    if(rank===1){let answer=`x+${a}`;return{...base,type:"mc",prompt:`Simplify (x^2-${a*a})/(x-${a}), where x cannot equal ${a}.`,choices:uniqueChoices(answer,[`x-${a}`,`x^2+${a}`,"1",`x^2-${a}`]),answer,lesson:"Factor a difference of squares, then cancel the common factor.",explanation:`x^2-${a*a}=(x-${a})(x+${a}), so the simplified expression is x+${a}.`,mistake:"Factoring or restriction error"}}
    if(rank===2)return{...base,type:"mc",prompt:`What feature does (x-${a})/((x-${a})(x+${b})) have at x=${a}?`,choices:uniqueChoices("Hole",["Vertical asymptote","x-intercept","No special feature"]),answer:"Hole",lesson:"A factor that cancels creates a hole. A denominator factor that remains creates a vertical asymptote.",explanation:`The x-${a} factor cancels, so x=${a} is a hole.`,mistake:"Asymptote/hole confusion"};
    let answer=b-a;return{...base,prompt:`Solve 1/(x+${a}) = 1/${b}.`,answer:[String(answer),`x=${answer}`],lesson:"If two fractions with numerator 1 are equal, their denominators must match. Then solve the small equation.",explanation:`x+${a}=${b}, so x=${answer}.`,mistake:"Rational equation error"};
  }
  if(topic==="Radicals"){
    if(rank===0){let pair=pick([[2,2,8],[2,3,12],[3,2,18],[2,5,20],[2,6,24],[3,3,27],[2,7,28],[4,2,32],[2,10,40],[2,11,44],[3,5,45],[4,3,48],[5,2,50]]),coef=pair[0],sf=pair[1],radicand=pair[2];return{...base,prompt:`Simplify sqrt(${radicand}).`,answer:radicalAnswers(coef,sf),lesson:"Find the perfect-square factor, pull its square root outside, and leave the rest inside.",explanation:`${radicand}=${coef*coef}*${sf}, so sqrt(${radicand})=${coef}sqrt(${sf}).`,mistake:"Radical simplification"}}
    if(rank===1){let sf=pick([2,3,5]),coef=2+(Math.floor(i/3)%3),radicand=coef*coef*sf;return{...base,prompt:`Write sqrt(${radicand}) in simplest radical form.`,answer:radicalAnswers(coef,sf),lesson:"Break the radicand into a perfect square times a leftover factor.",explanation:`${radicand}=${coef*coef}*${sf}, so sqrt(${radicand})=${coef}sqrt(${sf}).`,mistake:"Radical simplification"}}
    if(rank===2){let sf=pick([2,3,5]),a=2+(i%3),b=2+(Math.floor(i/3)%3),outside=1+(Math.floor(i/9)%3),rad1=a*a*sf,rad2=b*b*sf,coef=outside*a+b;return{...base,prompt:`Simplify ${outside}sqrt(${rad1}) + sqrt(${rad2}).`,answer:radicalAnswers(coef,sf),lesson:"Simplify each radical first, then combine like radical terms.",explanation:`${outside}sqrt(${rad1})=${outside*a}sqrt(${sf}) and sqrt(${rad2})=${b}sqrt(${sf}), so the sum is ${coef}sqrt(${sf}).`,mistake:"Combining radical terms"}}
    let add=1+(i%8),root=3+(Math.floor(i/8)%6),answer=root*root-add;return{...base,prompt:`Solve sqrt(x+${add}) = ${root}.`,answer:[String(answer),`x=${answer}`],lesson:"Square both sides, then solve for x. Always check the answer in the original radical equation.",explanation:`x+${add}=${root*root}, so x=${answer}. Check: sqrt(${answer}+${add})=${root}.`,mistake:"Radical equation error"};
  }
  if(topic==="Exponential Functions"){
    if(rank===0){let pair=pick([[2,2],[2,3],[2,4],[2,5],[2,6],[3,2],[3,3],[4,2],[4,3],[5,2],[6,2],[7,2],[8,2]]),baseNum=pair[0],exponent=pair[1],value=baseNum**exponent;return{...base,prompt:`Solve ${baseNum}^x = ${value}.`,answer:[String(exponent),`x=${exponent}`],lesson:"Write the number as a power with the same base, then match exponents.",explanation:`${value}=${baseNum}^${exponent}, so x=${exponent}.`,mistake:"Exponent rule error"}}
    if(rank===1){let pair=pick([[2,3],[2,4],[2,5],[2,6],[3,2],[3,3],[4,2],[4,3],[5,2],[6,2],[7,2],[8,2]]),baseNum=pair[0],exponent=pair[1],value=baseNum**exponent,coef=value<=36?3:2;return{...base,prompt:`Solve ${coef}*${baseNum}^x = ${coef*value}.`,answer:[String(exponent),`x=${exponent}`],lesson:"First divide away the coefficient, then match powers with the same base.",explanation:`Divide by ${coef}: ${baseNum}^x=${value}. Since ${baseNum}^${exponent}=${value}, x=${exponent}.`,mistake:"Exponent rule error"}}
    if(rank===2){let item=pick([[2,2,1,"plus"],[2,3,1,"plus"],[2,4,1,"plus"],[2,5,1,"plus"],[2,6,1,"plus"],[2,2,2,"plus"],[2,3,2,"plus"],[2,4,2,"plus"],[2,5,2,"plus"],[2,3,3,"plus"],[2,4,3,"plus"],[3,2,1,"plus"],[3,3,1,"plus"],[3,4,1,"plus"],[3,2,2,"plus"],[4,2,1,"plus"],[5,2,1,"plus"],[6,2,1,"plus"],[2,2,1,"minus"],[2,3,1,"minus"],[2,4,1,"minus"],[2,5,2,"minus"],[2,6,2,"minus"],[3,2,1,"minus"],[3,3,1,"minus"],[3,4,2,"minus"],[4,2,1,"minus"],[4,3,2,"minus"],[5,2,1,"minus"],[6,2,2,"minus"]]),baseNum=item[0],exponent=item[1],shift=item[2],form=item[3],value=form==="plus"?baseNum**(exponent+shift):baseNum**exponent,answer=form==="plus"?exponent:exponent+shift,prompt=form==="plus"?`Solve ${baseNum}^(x+${shift}) = ${value}.`:`Solve ${baseNum}^(x-${shift}) = ${value}.`;return{...base,prompt,answer:[String(answer),`x=${answer}`],lesson:"When the bases match, set the exponents equal and solve the small equation.",explanation:form==="plus"?`x+${shift}=${exponent+shift}, so x=${answer}.`:`x-${shift}=${exponent}, so x=${answer}.`,mistake:"Exponent equation error"}}
    if(rank===3){let item=pick([[2,3,5],[2,4,4],[2,5,3],[2,6,3],[2,7,2],[3,2,9],[3,3,5],[3,4,4],[4,2,8],[4,3,5],[5,2,7],[5,3,3],[6,2,6],[7,2,5],[8,2,4],[9,2,4],[10,2,3],[11,2,3],[12,2,2],[13,2,2]]),baseNum=item[0],exponent=item[1],coef=item[2],value=coef*(baseNum**exponent);return{...base,prompt:`A study tracker uses y=${coef}*${baseNum}^t. For what t is y=${value}?`,answer:[String(exponent),`t=${exponent}`],lesson:"This is an exponential model. Divide by the starting amount first, then match powers.",explanation:`${value}/${coef}=${baseNum**exponent}, and ${baseNum**exponent}=${baseNum}^${exponent}, so t=${exponent}.`,mistake:"Exponential model error"}}
    let baseNum=pick(rank===0?[2,3,4]:[2,3,4,5]),exponent=rank===0?2+(Math.floor(i/4)%2):2+(Math.floor(i/4)%3),value=baseNum**exponent,coef=2+(Math.floor(i/64)+i)%3,shift=1+(Math.floor(i/16)%3);
    if(rank===0)return{...base,prompt:`Solve ${baseNum}^x = ${value}.`,answer:[String(exponent),`x=${exponent}`],lesson:"Write the number as a power with the same base, then match exponents.",explanation:`${value}=${baseNum}^${exponent}, so x=${exponent}.`,mistake:"Exponent rule error"};
    if(rank===1)return{...base,prompt:`Solve ${coef}*${baseNum}^x = ${coef*value}.`,answer:[String(exponent),`x=${exponent}`],lesson:"First divide away the coefficient, then match powers with the same base.",explanation:`Divide by ${coef}: ${baseNum}^x=${value}. Since ${baseNum}^${exponent}=${value}, x=${exponent}.`,mistake:"Exponent rule error"};
    if(rank===2)return{...base,prompt:`Solve ${baseNum}^(x+${shift}) = ${baseNum**(exponent+shift)}.`,answer:[String(exponent),`x=${exponent}`],lesson:"When the bases match, set the exponents equal and solve the small equation.",explanation:`x+${shift}=${exponent+shift}, so x=${exponent}.`,mistake:"Exponent equation error"};
    return{...base,prompt:`A value follows y=${coef}*${baseNum}^t. For what t is y=${coef*value}?`,answer:[String(exponent),`t=${exponent}`],lesson:"Divide by the starting value, then match the remaining power.",explanation:`${coef*value}/${coef}=${value}, and ${value}=${baseNum}^${exponent}, so t=${exponent}.`,mistake:"Exponential model error"};
  }
  if(topic==="Logarithms"){
    const logBases=[2,3,4,5];
    if(rank===0){
      let pair=pick([[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[3,1],[3,2],[3,3],[4,1],[4,2],[4,3],[5,1],[5,2],[6,1],[6,2],[7,1],[7,2],[8,1],[8,2]]),baseNum=pair[0],exponent=pair[1],value=baseNum**exponent;
      return{...base,prompt:`What is log base ${baseNum} of ${value}? Translation: ${baseNum} to what power equals ${value}?`,answer:[String(exponent),`log_${baseNum}(${value})=${exponent}`],lesson:"A logarithm asks what exponent is needed.",explanation:`${baseNum}^${exponent}=${value}, so the answer is ${exponent}.`,mistake:"Logarithm meaning error"};
    }
    if(rank===1){
      let cases=[[2,1,2],[2,1,3],[2,2,2],[2,2,3],[2,3,2],[2,4,1],[3,1,2],[3,1,3],[3,2,1],[3,2,2],[3,3,1],[4,1,2],[4,2,1],[4,1,1],[5,1,2],[5,2,1],[6,1,1],[7,1,1],[8,1,1],[2,5,1]],item=cases[Math.abs(Math.floor(i/3))%cases.length],baseNum=item[0],leftPower=item[1],rightPower=item[2],left=baseNum**leftPower,right=baseNum**rightPower,form=Math.abs(i)%3;
      if(form===0){let answer=leftPower+rightPower;return{...base,prompt:`Use the product rule to find log base ${baseNum} of (${left} * ${right}).`,answer:[String(answer)],lesson:"Product rule: the log of a product becomes a sum of two logs.",explanation:`log base ${baseNum} of (${left} * ${right}) = log base ${baseNum} of ${left} + log base ${baseNum} of ${right} = ${leftPower} + ${rightPower} = ${answer}.`,mistake:"Log product rule error"}}
      if(form===1){let numerator=baseNum**(leftPower+rightPower),answer=leftPower;return{...base,prompt:`Use the quotient rule to find log base ${baseNum} of (${numerator} / ${right}).`,answer:[String(answer)],lesson:"Quotient rule: the log of a quotient becomes the first log minus the second log.",explanation:`log base ${baseNum} of (${numerator} / ${right}) = ${leftPower+rightPower} - ${rightPower} = ${answer}.`,mistake:"Log quotient rule error"}}
      let power=2+(Math.floor(i/60)%2),answer=leftPower*power;return{...base,prompt:`You know log base ${baseNum} of ${left} = ${leftPower}. Use the power rule to find log base ${baseNum} of (${left}^${power}).`,answer:[String(answer)],lesson:"Power rule: an exponent inside a logarithm moves to the front as a multiplier.",explanation:`log base ${baseNum} of (${left}^${power}) = ${power} * log base ${baseNum} of ${left} = ${power} * ${leftPower} = ${answer}.`,mistake:"Log power rule error"};
    }
    if(rank===2){
      let form=Math.abs(i)%4,baseNum=logBases[Math.floor(Math.abs(i)/4)%logBases.length],pairs=[["x","y"],["m","n"],["a","c"],["p","q"],["u","v"],["r","s"]],vars=pairs[Math.floor(Math.abs(i)/16)%pairs.length],left=vars[0],right=vars[1],power=2+(Math.floor(Math.abs(i)/96)%3);
      if(form===0){let answer=`log base ${baseNum} of ${left} + log base ${baseNum} of ${right}`;return{...base,type:"mc",prompt:`Expand log base ${baseNum} of (${left}*${right}).`,choices:uniqueChoices(answer,[`log base ${baseNum} of ${left} - log base ${baseNum} of ${right}`,`(log base ${baseNum} of ${left})(log base ${baseNum} of ${right})`,`log base ${baseNum} of (${left}+${right})`]),answer,lesson:"Product rule: log(xy) = log(x) + log(y).",explanation:`Because ${left} and ${right} are multiplied inside the log, split them into a sum of logs.`,mistake:"Log product rule error"}}
      if(form===1){let answer=`log base ${baseNum} of ${left} - log base ${baseNum} of ${right}`;return{...base,type:"mc",prompt:`Expand log base ${baseNum} of (${left}/${right}).`,choices:uniqueChoices(answer,[`log base ${baseNum} of ${left} + log base ${baseNum} of ${right}`,`log base ${baseNum} of (${left}-${right})`,`(log base ${baseNum} of ${left})/(log base ${baseNum} of ${right})`]),answer,lesson:"Quotient rule: log(x/y) = log(x) - log(y).",explanation:`Because ${left} is divided by ${right} inside the log, subtract the second log from the first.`,mistake:"Log quotient rule error"}}
      if(form===2){let answer=`${power}*log base ${baseNum} of ${left}`;return{...base,type:"mc",prompt:`Expand log base ${baseNum} of (${left}^${power}).`,choices:uniqueChoices(answer,[`log base ${baseNum} of (${power}*${left})`,`log base ${baseNum} of ${left} + ${power}`,`(log base ${baseNum} of ${left})^${power}`]),answer,lesson:"Power rule: log(x^p) = p*log(x).",explanation:`Move the exponent ${power} in front of the logarithm as a multiplier.`,mistake:"Log power rule error"}}
      let answer=`log base ${baseNum} of (${left}^${power}*${right})`;return{...base,type:"mc",prompt:`Write ${power}*log base ${baseNum} of ${left} + log base ${baseNum} of ${right} as one logarithm.`,choices:uniqueChoices(answer,[`log base ${baseNum} of (${power}*${left}+${right})`,`log base ${baseNum} of (${left}^${power}/${right})`,`log base ${baseNum} of ((${left}+${right})^${power})`]),answer,lesson:"Move the multiplier up as an exponent, then use the product rule to combine the sum.",explanation:`${power}*log base ${baseNum} of ${left} becomes log base ${baseNum} of ${left}^${power}; adding the other log multiplies the expressions.`,mistake:"Condensing logarithms error"};
    }
    let form=Math.abs(i)%4,baseNum=logBases[Math.floor(Math.abs(i)/4)%logBases.length],pairs=[["m","n"],["a","b"],["u","v"],["r","s"],["p","q"]],vars=pairs[Math.floor(Math.abs(i)/16)%pairs.length],left=vars[0],right=vars[1],leftLog=1+(Math.floor(Math.abs(i)/80)%4),rightLog=1+(Math.floor(Math.abs(i)/320)%3);
    if(form===0){let answer=2*leftLog-rightLog;return{...base,prompt:`Given log base ${baseNum} of ${left} = ${leftLog} and log base ${baseNum} of ${right} = ${rightLog}, find log base ${baseNum} of (${left}^2/${right}).`,answer:[String(answer)],lesson:"Use the power rule first, then the quotient rule: 2*log(m) - log(n).",explanation:`2(${leftLog}) - ${rightLog} = ${answer}.`,mistake:"Combining log rules error"}}
    if(form===1){let power=2+(Math.floor(Math.abs(i)/20)%3),answer=`log base ${baseNum} of (${left}^${power}*${right})`;return{...base,type:"mc",prompt:`Condense ${power}*log base ${baseNum} of ${left} + log base ${baseNum} of ${right} into one logarithm.`,choices:uniqueChoices(answer,[`log base ${baseNum} of (${power}*${left}+${right})`,`log base ${baseNum} of (${left}^${power}/${right})`,`log base ${baseNum} of ((${left}+${right})^${power})`]),answer,lesson:"The multiplier becomes an exponent, and addition between logs becomes multiplication inside one log.",explanation:`Move ${power} up as the exponent on ${left}, then use the product rule to multiply by ${right}.`,mistake:"Condensing logarithms error"}}
    if(form===2){let knownPower=1+(Math.floor(Math.abs(i)/4)%2),answerPower=1+(Math.floor(Math.abs(i)/8)%3),known=baseNum**knownPower,total=knownPower+answerPower,answer=baseNum**answerPower;return{...base,prompt:`Solve log base ${baseNum} of x + log base ${baseNum} of ${known} = ${total}.`,answer:[String(answer),`x=${answer}`],lesson:"Use the product rule to combine the logs, or subtract the known log value. Then keep the positive solution.",explanation:`log base ${baseNum} of ${known} = ${knownPower}, so log base ${baseNum} of x = ${total}-${knownPower}=${answerPower}. Therefore x=${baseNum}^${answerPower}=${answer}.`,mistake:"Log equation or domain error"}}
    let shift=1+(Math.floor(Math.abs(i)/4)%12),reverse=Math.floor(Math.abs(i)/48)%2===1,answer=reverse?`x < ${shift}`:`x > ${shift}`,inside=reverse?`${shift}-x`:`x-${shift}`;return{...base,type:"mc",prompt:`For log base ${baseNum} of (${inside}), which restriction is required?`,choices:uniqueChoices(answer,[reverse?`x > ${shift}`:`x < ${shift}`,`x >= ${shift}`,`x != ${shift}`]),answer,lesson:"A logarithm's inside expression must be strictly positive.",explanation:`Require ${inside} > 0, which gives ${answer}.`,mistake:"Log domain error"};
  }
  if(topic==="Sequences"){
    let first=1+(i%7),difference=rank===0?1+(Math.floor(i/7)%4):2+(Math.floor(i/7)%6),term=rank===0?4+(Math.floor(i/28)%4):5+(Math.floor(i/28)%8),answer=first+(term-1)*difference;
    if(rank<=1)return{...base,prompt:`Find term ${term} of the arithmetic sequence with a1=${first} and common difference d=${difference}.`,answer:[String(answer),`a${term}=${answer}`],lesson:"Use a_n=a1+(n-1)d for an arithmetic sequence.",explanation:`a${term}=${first}+(${term}-1)(${difference})=${answer}.`,mistake:"Sequence formula error"};
    if(rank===2){let ratio=2+(i%3),geo=first*ratio**(term-1);return{...base,prompt:`Find term ${term} of the geometric sequence with a1=${first} and ratio ${ratio}.`,answer:[String(geo),`a${term}=${geo}`],lesson:"For a geometric sequence, multiply by the ratio each step: a_n=a1*r^(n-1).",explanation:`a${term}=${first}*${ratio}^${term-1}=${geo}.`,mistake:"Geometric sequence formula error"}}
    let sum=term*(2*first+(term-1)*difference)/2;return{...base,prompt:`Find the sum of the first ${term} terms of the arithmetic sequence with a1=${first} and d=${difference}.`,answer:[String(sum),`S${term}=${sum}`],lesson:"Use S_n = n/2(2a1+(n-1)d).",explanation:`S_${term}=${term}/2(2(${first})+(${term}-1)${difference})=${sum}.`,mistake:"Arithmetic series error"};
  }
  if(topic==="Systems"){
    let x=1+(i%6),y=2+(Math.floor(i/6)%7),m1=rank===0?1:1+(Math.floor(i/42)%3),m2=rank<=1?-1:-(1+((Math.floor(i/126)+i)%3)),b1=y-m1*x,b2=y-m2*x;
    if(rank===0)return{...base,prompt:`Solve the system y=x ${sign(b1)} and y=-x ${sign(b2)}. Give the ordered pair.`,answer:[`(${x},${y})`,`${x},${y}`],lesson:"Set the two equations equal, solve for x, then plug x back in.",explanation:`The lines meet at x=${x}. Substituting gives y=${y}, so the solution is (${x}, ${y}).`,mistake:"System solving error"};
    if(rank<=2)return{...base,prompt:`Solve the system y=${m1}x ${sign(b1)} and y=${m2}x ${sign(b2)}. Give the ordered pair.`,answer:[`(${x},${y})`,`${x},${y}`],lesson:"Set the two expressions for y equal, solve for x, and substitute to find y.",explanation:`The two equations are equal at x=${x}; substituting gives y=${y}. The solution is (${x}, ${y}).`,mistake:"System solving error"};
    let c=2+(i%4),d=c*x+y;return{...base,prompt:`Solve the system ${c}x + y = ${d} and y=${m2}x ${sign(b2)}. Give the ordered pair.`,answer:[`(${x},${y})`,`${x},${y}`],lesson:"Substitute the expression for y into the other equation, solve for x, then find y.",explanation:`Substituting y=${m2}x ${sign(b2)} gives x=${x}, then y=${y}.`,mistake:"System substitution error"};
  }
  if(topic==="Trigonometry"){
    let degrees=pick(rank===0?[0,15,30,36,45,60,72,90,120,135,150,180]:rank===1?[120,135,150,180,210,225,240,270,300,315,330,360]:rank===2?[15,30,45,60,75,90,105,120,135,150,165,180,195,210,225,240,255,270,285,300,315,330,345,360,390,420,450,480,510,540]:[-30,-45,-60,390,420,450,480,510,540,570,600,630]),answer=piAnswer(degrees);
    if(rank<=2)return{...base,prompt:`Convert ${degrees} degrees to radians.`,answer:[answer],lesson:"Multiply degrees by pi/180, then reduce the fraction.",explanation:`${degrees}*pi/180 simplifies to ${answer}.`,mistake:"Degree/radian conversion"};
    let theta=pick([30,45,60]),sine=theta===30?"1/2":theta===45?"sqrt(2)/2":"sqrt(3)/2";return{...base,type:"mc",prompt:`On 0 to 90 degrees, which angle has sin(theta)=${sine}?`,choices:uniqueChoices(`${theta} degrees`,["30 degrees","45 degrees","60 degrees","90 degrees"]),answer:`${theta} degrees`,lesson:"Use the common special-angle sine values from the unit circle.",explanation:`sin(${theta} degrees)=${sine}, so theta=${theta} degrees.`,mistake:"Special angle error"};
  }
  return null;
}
function cleanGeneratedQuestion(topic,q,seed){if(topic==="Exponential Functions"&&/log/i.test(`${q.prompt} ${q.lesson} ${q.explanation}`)){q=generatedTopicQuestion(topic,seed+41,q.difficulty)}q.id=`${q.id}-${Math.floor(Math.random()*100000)}`;return q}
function chooseTopicQuestions(topic,count,difficulty,options={}){data=shapeData(data);let remember=options.remember!==false,counterKey=normalize(topic),start=Number(data.generatorLog.topicCounters[counterKey])||0,used=new Set(data.generatorLog.usedPromptKeys),picked=[],pickedKeys=new Set(),seed=start+(++data.generatorLog.sessionCounter*17),limit=Math.max(4000,count*320),lastTried=0;for(let tries=0;picked.length<count&&tries<limit;tries++){lastTried=tries;let q=cleanGeneratedQuestion(topic,generatedTopicQuestion(topic,seed+tries,difficulty),seed+tries),key=questionKey(q);if(!pickedKeys.has(key)&&!used.has(key)){picked.push(q);pickedKeys.add(key)}}for(let tries=0;picked.length<count&&tries<limit;tries++){lastTried=Math.max(lastTried,limit+tries);let q=cleanGeneratedQuestion(topic,generatedTopicQuestion(topic,seed+tries*7+1009,difficulty),seed+tries*7+1009),key=questionKey(q);if(!pickedKeys.has(key)){picked.push(q);pickedKeys.add(key)}}for(let tries=0;picked.length<count&&tries<limit;tries++){lastTried=Math.max(lastTried,limit*2+tries);let q=cleanGeneratedQuestion(topic,generatedTopicQuestion(topic,seed+tries*13+5003,difficulty),seed+tries*13+5003),key=questionKey(q);if(!pickedKeys.has(key)){picked.push(q);pickedKeys.add(key)}}while(picked.length<count){let added=false;for(let tries=0;picked.length<count&&tries<limit;tries++){let rawSeed=seed+lastTried+tries*19+9001,q=cleanGeneratedQuestion(topic,generatedTopicQuestion(topic,rawSeed,difficulty),rawSeed),key=questionKey(q);if(!pickedKeys.has(key)){picked.push(q);pickedKeys.add(key);added=true}}if(!added){let rawSeed=seed+lastTried+picked.length*23+17011,q=cleanGeneratedQuestion(topic,generatedTopicQuestion(topic,rawSeed,difficulty),rawSeed);picked.push(q)}}data.generatorLog.topicCounters[counterKey]=start+Math.max(lastTried+count+37,count*43);if(remember)rememberQuestionSet(picked);return picked}
function chooseUnitQuestions(topic,count){let levels=["Warm-up","Easy","Medium","Honors"],picked=[],seen=new Set(),tries=0;while(picked.length<count&&tries<count*60+240){let level=levels[tries%levels.length],q=chooseTopicQuestions(topic,1,level,{remember:false})[0],key=questionKey(q);if(!seen.has(key)){picked.push(q);seen.add(key)}tries++}while(picked.length<count){let level=levels[picked.length%levels.length],q=chooseTopicQuestions(topic,1,level,{remember:false})[0];picked.push(q)}rememberQuestionSet(picked);return picked}
function localQuestionFallback(mode,topic,difficulty,count){return mode==="topic"?chooseTopicQuestions(topic,count,difficulty):mode==="unit"?chooseUnitQuestions(topic,count):chooseQuestions()}
function cleanAIQuestion(q,i,topic,difficulty,mode){
  let type=["mc","tf","text"].includes(q.type)?q.type:"text",answer=q.answer??"",choices=Array.isArray(q.choices)?q.choices.map(String):[];
  if(type==="tf"){choices=["True","False"]}
  if(type==="mc"){choices=uniqueChoices(String(Array.isArray(answer)?answer[0]:answer),choices);if(choices.length<4)type="text"}
  let forcedTopic=(mode==="topic"||mode==="unit")?topic:String(q.topic||topic||"Algebra 2"),forcedDifficulty=mode==="topic"?difficulty:String(q.difficulty||difficulty||"Mixed");
  return{ id:`ai-${Date.now()}-${i}-${Math.floor(Math.random()*100000)}`, topic:String(forcedTopic).slice(0,60), difficulty:String(forcedDifficulty).slice(0,30), type, prompt:String(q.prompt||"Solve the problem.").slice(0,500), choices, answer, lesson:String(q.lesson||"Use the main Algebra 2 idea for this topic, then simplify carefully.").slice(0,700), explanation:String(q.explanation||"Compare your answer with the correct answer and review each algebra step.").slice(0,900), mistake:String(q.mistake||"Careless algebra error").slice(0,80) }
}
async function generatePracticeQuestions(mode,topic,difficulty,count){
  toast("Creating your test…");
  let questions=localQuestionFallback(mode,topic,difficulty,count);
  toast("Your test is ready.");
  return questions;
}
async function upgradeUnseenQuestions(sessionId,mode,topic,difficulty,count){
  if(isOffline()||!functionsApi||!authUser||authUser.offline||!sessionId)return;
  try{
    let result=await callFn("generateQuestionsWithOpenAI",{mode,topic,difficulty,count,recentPrompts:(data.generatorLog.usedPromptTexts||[]).slice(-80)});
    if(!exam||exam.sessionId!==sessionId)return;
    let online=(result.questions||[]).map((q,i)=>cleanAIQuestion(q,i,topic,difficulty,mode)).filter(questionHasFriendlyNumbers),existing=new Set(exam.questions.map(questionKey)),replacements=[];
    for(let i=0;i<exam.questions.length&&online.length;i++){
      let current=exam.questions[i];
      if(i===exam.index||exam.answers[current.id]!=null)continue;
      let replacement;
      while(online.length&&!replacement){let candidate=online.shift(),key=questionKey(candidate);if(!existing.has(key)){replacement=candidate;existing.add(key)}}
      if(replacement){exam.questions[i]=replacement;replacements.push(replacement)}
    }
    if(replacements.length){rememberQuestionSet(replacements);data.draft=exam;save()}
  }catch(error){console.warn("Background question refresh:",error)}
}
function validPositiveInteger(value){return Number.isInteger(Number(value))&&Number(value)>0}
function updateSetupMode(){let mode=$("#examMode").value,customMode=mode!=="adaptive",unitMode=mode==="unit",day=data.history.length+1,count=customMode?$("#topicQuestionCount").value:10,minutes=customMode?$("#topicTestMinutes").value:30,difficulty=$("#topicDifficulty").value||"Warm-up",focus=mode==="topic"?`${$("#topicSelect").value} • ${difficulty}`:unitMode?`${$("#topicSelect").value} • mixed end-of-unit review`:getFocus(),bestie=$("#voiceMode")?.value==="bestie";$("#topicControls").classList.toggle("hidden",!customMode);$("#topicDifficultyField")?.classList.toggle("hidden",unitMode);$("#focusLabel").textContent=bestie?"TODAY'S MAIN CHARACTER MISSION":mode==="topic"?"Selected topic":unitMode?"End-of-unit test":"Today’s adaptive focus";$("#todayFocus").textContent=focus;$("#dayLabel").textContent=bestie?`DAY ${day} • ${count||"—"} QUESTIONS • ${minutes||"—"} MINUTES OF LOCK-IN`:`Day ${day} • ${count||"—"} questions • ${minutes||"—"} minutes`}
async function startExam(e){
  e?.preventDefault();let startButton=$("#startExamButton");if(startButton?.disabled)return;
  let originalButtonHtml=startButton?.innerHTML||"",mode=$("#examMode").value,customMode=mode!=="adaptive",topic=$("#topicSelect").value,difficulty=$("#topicDifficulty").value,count=customMode?Number($("#topicQuestionCount").value):10,minutes=customMode?Number($("#topicTestMinutes").value):30,practiceSource=pendingPracticeSource||"setup";pendingPracticeSource="";
  if(customMode&&(!validPositiveInteger(count)||!validPositiveInteger(minutes))){toast("Enter positive whole numbers for questions and minutes.");return}
  playFeedback("tap");if(startButton){startButton.disabled=true;startButton.textContent=$("#voiceMode").value==="bestie"?"BUILDING YOUR SLAY LIST…":"Creating your test…"}
  try{
    if(!(await canStartPractice({mode,topic:customMode?topic:"Adaptive mix",difficulty:mode==="topic"?difficulty:"Mixed",questionCount:count,timeLimitMinutes:minutes,source:practiceSource})))return;
    data.profile={name:$("#studentName").value.trim(),voice:$("#voiceMode").value,plan:$("#planLength").value,theme:$("#themeSelect").value,examMode:mode,topic,topicDifficulty:difficulty,topicQuestionCount:String(count),topicTestMinutes:String(minutes)};save();
    let questions=await generatePracticeQuestions(mode,topic,difficulty,count),sessionId=`${Date.now()}-${Math.random().toString(36).slice(2)}`;
    exam={generatorVersion:GENERATOR_VERSION,sessionId,mode,selectedTopic:customMode?topic:null,selectedDifficulty:mode==="topic"?difficulty:mode==="unit"?"Mixed unit review":null,questionCount:count,timeLimitMinutes:minutes,learningSource:practiceSource,questions,answers:{},confidence:{},hints:{},assisted:{},chats:{},answerFeedback:{},markedForReview:{},index:0,seconds:minutes*60,totalSeconds:minutes*60,startedAt:new Date().toISOString(),formulaOpens:0};
    data.draft=exam;save();applyProfile();showView("exam");$("#examStudent").textContent=isBestieMode()?`${bestieName().toUpperCase()}, LOCK INNN 🔥`:`${data.profile.name}'s exam`;renderQuestion();startTimer();upgradeUnseenQuestions(sessionId,mode,topic,difficulty,count);
  }catch(error){console.error("Could not start test:",error);toast(error.message||"Could not create this test. Please try again.")}
  finally{if(startButton){startButton.disabled=false;startButton.innerHTML=originalButtonHtml}}
}
async function makeWorksheet(){let mode=$("#examMode").value,customMode=mode!=="adaptive",topic=$("#topicSelect").value,difficulty=$("#topicDifficulty").value,count=customMode?Number($("#topicQuestionCount").value):10,minutes=customMode?Number($("#topicTestMinutes").value):30;if(customMode&&(!validPositiveInteger(count)||!validPositiveInteger(minutes))){toast("Enter a positive whole number for the worksheet questions.");return}data.profile={...data.profile,name:$("#studentName").value.trim(),voice:$("#voiceMode").value,plan:$("#planLength").value,theme:$("#themeSelect").value,examMode:mode,topic,topicDifficulty:difficulty,topicQuestionCount:String(count),topicTestMinutes:String(minutes)};save();let questions=await generatePracticeQuestions(mode,topic,difficulty,count),title=mode==="topic"?`${topic} ${difficulty} Worksheet`:mode==="unit"?`${topic} End-of-Unit Worksheet`:"Adaptive Mix Worksheet";renderWorksheet({title,mode,topic:customMode?topic:"Adaptive mix",difficulty:mode==="topic"?difficulty:mode==="unit"?"Mixed unit review":"Mixed",count:questions.length,minutes,questions});trackActivity("worksheetGenerated",{mode,topic:customMode?topic:"Adaptive mix",difficulty:mode==="topic"?difficulty:"Mixed",questionCount:questions.length});showView("worksheet")}
function printCurrentWorksheet(){trackActivity("worksheetPrinted",{source:"worksheet"});window.print()}
function answerText(q){let raw=Array.isArray(q.answer)?q.answer[0]:q.answer,values=String(raw??"").match(/[+-]?(?:\d+(?:\.\d+)?|\.\d+)/g);if(q.topic==="Quadratics"&&numericSolutionSetKey(raw)&&values?.length>1)return values.map(value=>`x = ${value}`).join(" or ");return raw}
function renderWorksheet(w){$("#worksheetPaper").innerHTML=`<div class="worksheet-head"><p class="kicker">HONORS ALGEBRA 2 PREP</p><h1>${escapeHtml(w.title)}</h1><div class="worksheet-meta"><span>Name: ____________________</span><span>Date: ____________________</span><span>${escapeHtml(w.count)} questions</span><span>Difficulty: ${escapeHtml(w.difficulty)}</span></div><p>Show your work. Circle or write your final answer clearly.</p></div><ol class="worksheet-list">${w.questions.map(q=>`<li><div class="worksheet-topic">${escapeHtml(q.topic)} • ${escapeHtml(q.difficulty)}</div><p>${escapeHtml(q.prompt)}</p>${q.type!=="text"?`<div class="worksheet-choices">${q.choices.map((c,i)=>`<span>${String.fromCharCode(65+i)}. ${escapeHtml(c)}</span>`).join("")}</div>`:""}<div class="answer-lines"><span></span><span></span></div></li>`).join("")}</ol><section class="answer-key"><h2>Answer key</h2><ol>${w.questions.map(q=>`<li>${escapeHtml(answerText(q))}</li>`).join("")}</ol></section>`}
function syncReviewMark(){if(!exam)return;let current=exam.questions[exam.index],marked=Boolean(exam.markedForReview?.[current.id]),button=$("#markReview");if(button){button.classList.toggle("active",marked);button.textContent=marked?"★ Marked for review":"☆ Mark for review"}$("#questionGrid")?.querySelectorAll("button").forEach((item,index)=>item.classList.toggle("flagged",Boolean(exam.markedForReview?.[exam.questions[index]?.id])))}
function renderDifficultyControl(){
  let box=$("#adaptiveDifficultyControl");
  if(!box||!exam)return;
  syncReviewMark();
  let show=exam.mode==="topic"&&isPremiumAccount()&&exam.index<exam.questions.length-1;
  box.classList.toggle("hidden",!show);
  if(!show){box.innerHTML="";return}
  let current=exam.questions[exam.index]?.difficulty||exam.selectedDifficulty||"Warm-up",easier=shiftDifficulty(current,-1),harder=shiftDifficulty(current,1),next=exam.questions[exam.index+1];
  box.innerHTML=`<p>Want the next question to be easier or harder?</p><div><button class="soft" type="button" data-next-level="easier" ${easier===current?"disabled":""}>Easier</button><button class="soft" type="button" data-next-level="harder" ${harder===current?"disabled":""}>Harder</button></div><small>Current: ${escapeHtml(current)} · Next: ${escapeHtml(next?.difficulty||exam.selectedDifficulty||"Warm-up")}</small>`;
  $$("[data-next-level]").forEach(b=>b.onclick=()=>setNextQuestionDifficulty(b.dataset.nextLevel));
}
async function setNextQuestionDifficulty(direction){
  if(!exam||exam.mode!=="topic"||!isPremiumAccount())return;
  if(exam.index>=exam.questions.length-1){toast("This is the last question.");return}
  let oldNext=exam.questions[exam.index+1];
  if(oldNext&&exam.answers[oldNext.id]){toast("The next question is already answered, so I kept it.");return}
  let current=exam.questions[exam.index]?.difficulty||exam.selectedDifficulty||"Warm-up",target=shiftDifficulty(current,direction==="harder"?1:-1);
  if(target===current){toast(direction==="harder"?"Already at Honors.":"Already at Warm-up.");return}
  let box=$("#adaptiveDifficultyControl"),buttons=box?$$("[data-next-level]"):[];
  buttons.forEach(b=>b.disabled=true);
  if(box)box.insertAdjacentHTML("beforeend",`<small class="difficulty-loading">Making the next question ${target.toLowerCase()}…</small>`);
  try{
    let replacement=(await generatePracticeQuestions("topic",exam.selectedTopic,target,1))[0];
    replacement.topic=exam.selectedTopic;
    replacement.difficulty=target;
    exam.questions[exam.index+1]=replacement;
    exam.difficultyRequests??=[];
    exam.difficultyRequests.push({from:current,to:target,direction,questionNumber:exam.index+1,createdAt:new Date().toISOString()});
    data.draft=exam;save();renderDifficultyControl();toast(`Next question set to ${target}.`);
  }catch(error){
    toast(error.message||"Could not adjust the next question.");
    renderDifficultyControl();
  }
}
function setConfidence(questionId,value){if(!exam||!["guessing","unsure","confident"].includes(value))return;exam.confidence??={};exam.confidence[questionId]=value;data.draft=exam;save();renderConfidenceCheck(exam.questions[exam.index]);playHapticFeedback("tap")}
function renderConfidenceCheck(question){let box=$("#confidenceCheck");if(!box||!exam||!question)return;let selected=exam.confidence?.[question.id]||"";box.querySelectorAll("[data-confidence]").forEach(button=>{let active=button.dataset.confidence===selected;button.classList.toggle("active",active);button.setAttribute("aria-pressed",active?"true":"false");button.onclick=()=>setConfidence(question.id,button.dataset.confidence)})}
function renderQuestion(){let q=exam.questions[exam.index],a=exam.answers[q.id],bestie=isBestieMode();$("#examStudent").textContent=bestie?bestieQuestionHeading(exam.index):`${data.profile.name||"Student"}'s exam`;$("#timer small").textContent=bestie?"LOCK-IN CLOCK":"TIME LEFT";$(".progress-label span").textContent=bestie?"GLOW-UP PROGRESS":"Progress";$("#questionTopic").textContent=q.topic;$("#questionDifficulty").textContent=q.difficulty;$("#questionType").textContent=q.type==="mc"?"MULTIPLE CHOICE":q.type==="tf"?"TRUE OR FALSE":"SHORT ANSWER";$("#questionPrompt").textContent=q.prompt;let area=$("#answerArea");if(q.type==="text")area.innerHTML=`<label><span class="kicker">${bestie?"DROP YOUR ANSWER":"YOUR ANSWER"}</span><input class="answer-input" id="textAnswer" value="${escapeHtml(a||"")}" placeholder="${bestie?"Drop your answer here, bestie…":"Type your answer here"}"><small class="answer-format-note">Equivalent forms are accepted—fractions, decimals, reordered terms, and standard math notation are checked.</small></label>`;else area.innerHTML=`<div class="choice-list">${q.choices.map((c,i)=>`<label class="choice"><input type="radio" name="answer" value="${escapeHtml(c)}" ${a===c?"checked":""}><span><b>${String.fromCharCode(65+i)}.</b> ${c}</span></label>`).join("")}</div>`;$("#lesson").classList.add("hidden");$("#teachButton").textContent=bestie?"✦ BESTIE SOS — TEACH ME THIS":"✦ Teach me this topic";$("#progressText").textContent=`${exam.index+1} / ${exam.questions.length}`;$("#progressFill").style.width=`${(exam.index+1)/exam.questions.length*100}%`;$("#prevButton").disabled=exam.index===0;$("#nextButton").textContent=bestie?(exam.index===exam.questions.length-1?"REVEAL THE SLAY →":"NEXT ONE—WE'RE COOKING →"):(exam.index===exam.questions.length-1?"Submit exam →":"Next question →");$("#questionGrid").innerHTML=exam.questions.map((x,i)=>`<button class="${i===exam.index?"current":exam.answers[x.id]!=null?"answered":""}" data-index="${i}">${i+1}</button>`).join("");$("#questionGrid").querySelectorAll("button").forEach(b=>b.onclick=()=>{playHapticFeedback("tap");exam.index=+b.dataset.index;renderQuestion()});renderDifficultyControl();renderConfidenceCheck(q);area.querySelectorAll("input").forEach(i=>i.oninput=()=>{if(i.type==="radio")playHapticFeedback("tap");setAnswer(q.id,i.value)})}
function setAnswer(id,val){exam.answers[id]=val;data.draft=exam;save();$("#saveStatus").textContent="Saved ✓";setTimeout(()=>$("#saveStatus").textContent="Answer saves automatically",900)}
function toggleMarkForReview(){if(!exam)return;let q=exam.questions[exam.index];exam.markedForReview??={};if(exam.markedForReview[q.id])delete exam.markedForReview[q.id];else exam.markedForReview[q.id]=true;data.draft=exam;save();renderQuestion();toast(exam.markedForReview[q.id]?"Marked for review.":"Review mark removed.")}
function next(){let q=exam.questions[exam.index];if(exam.answers[q.id]==null||exam.answers[q.id]===""){playHapticFeedback("incorrect");toast(isBestieMode()?"BESTIE, DROP AN ANSWER FIRST 😭":"Add an answer before moving on.");return}let locallyCorrect=isCorrect(q,exam.answers[q.id]),answerState=locallyCorrect?"correct":q.type==="text"?"pending":"incorrect";exam.answerFeedback??={};if(exam.answerFeedback[q.id]!==answerState){exam.answerFeedback[q.id]=answerState;if(answerState==="pending"){playFeedback("tap");toast(isBestieMode()?"LOCKED IN—WE'LL CHECK EQUIVALENT FORMS AT THE END ✨":"Answer saved. Equivalent forms will be checked at the end.")}else{playFeedback(answerState);if(isBestieMode())toast(bestieLine(answerState==="correct"?BESTIE_CORRECT_HYPE:BESTIE_RETRY_HYPE,exam.index))}data.draft=exam;save()}if(exam.index<exam.questions.length-1){exam.index++;renderQuestion()}else finishExam()}
const COACH_EXAMPLES={
  "Functions":"Example: if f(x)=2x+3, then f(4)=2(4)+3=11. Replace x with the input first.",
  "Quadratics":"Example: x²−5x+6 factors into (x−2)(x−3), so the solutions are 2 and 3.",
  "Complex Numbers":"Example: i⁶ has remainder 2 when divided by 4, so i⁶=i²=−1.",
  "Polynomials":"Example: the remainder of p(x)=x²+1 divided by x−3 is p(3)=10.",
  "Rational Functions":"Example: (x²−9)/(x−3)=(x−3)(x+3)/(x−3)=x+3, but x still cannot equal 3.",
  "Radicals":"Example: √50=√(25·2)=5√2. Pull the square root of the perfect square outside.",
  "Exponential Functions":"Example: 2ˣ=16 becomes 2ˣ=2⁴, so x=4.",
  "Logarithms":"Example: log₂(8)=3 because 2³=8. A log is asking for an exponent.",
  "Exponentials & Logs":"Example: log₂(8)=3 means 2³=8.",
  "Sequences":"Example: for 2,5,8,… the difference is 3, so a₆=2+5(3)=17.",
  "Systems":"Example: set y=x+2 and y=−x+6 equal: x+2=−x+6, so x=2 and y=4.",
  "Trigonometry":"Example: 60°·π/180=π/3 radians."
};
const COACH_FORMULAS={
  "Functions":"For f(a), replace every x in the rule with a.",
  "Quadratics":"Quadratic formula: x=(−b±√(b²−4ac))/(2a). Factoring may be faster when the numbers are friendly.",
  "Complex Numbers":"Powers of i repeat every four: i, −1, −i, 1.",
  "Polynomials":"Remainder Theorem: dividing p(x) by x−a leaves p(a).",
  "Rational Functions":"Factor first. Canceled denominator factors make holes; remaining denominator zeros make vertical asymptotes.",
  "Radicals":"√(a·b)=√a·√b. Look for the largest perfect-square factor.",
  "Exponential Functions":"Typical form: y=a(b)ˣ. If possible, rewrite both sides with the same base.",
  "Logarithms":"logₐ(b)=x means aˣ=b.",
  "Exponentials & Logs":"logₐ(b)=x means aˣ=b.",
  "Sequences":"Arithmetic term: aₙ=a₁+(n−1)d. Arithmetic sum: Sₙ=n/2(a₁+aₙ)=n/2[2a₁+(n−1)d]. Geometric term: aₙ=a₁rⁿ⁻¹. Finite geometric sum: Sₙ=a₁(1−rⁿ)/(1−r).",
  "Systems":"Set equal expressions equal, solve one variable, then substitute back.",
  "Trigonometry":"Degrees to radians: multiply by π/180."
};
const MATH_ONLY_COACH_REPLY="I can only help with math here. Ask me about this question, an Algebra 2 idea, or another math problem.";
function isMathCoachMessage(text,q){
  let t=String(text||"").toLowerCase().trim();
  if(!t)return false;
  let mathWords=/\b(math|algebra|equation|expression|function|graph|solve|solution|factor|formula|variable|constant|coefficient|term|exponent|exponential|power|log|logarithm|radical|root|square|quadratic|polynomial|rational|fraction|decimal|integer|number|sequence|system|matrix|domain|range|slope|intercept|parabola|vertex|asymptote|complex|imaginary|trig|trigonometry|sine|cosine|tangent|angle|degree|radian|geometry|calculus|probability|statistics|mean|median|ratio|percent|simplify|evaluate|calculate|proof|theorem|x|y)\b/;
  let followUpWords=/\b(explain|why|how|hint|help|confused|understand|step|start|next|answer|example|simpler|again|check|correct|wrong|method|rule|walk me through|doesn'?t make sense|what does that mean)\b/;
  let conversationWords=/\b(that'?s what i meant|meant to say|i meant|i was trying to say|ohh?|okay|ok|got it|makes sense|thank you|thanks|exactly|right|wait|oops|my bad|yeah|yep|yes|nope|no)\b/;
  let confusionWords=/(?:\bi\s*(?:do\s*not|don'?t|dont)\s*(?:get|understand)(?:\s+(?:it+|this+|that+))?|\bi'?m\s+(?:so\s+)?lost+|\b(?:huh+|what+)\b|(?:made|makes?|making)\s+(?:absolutely\s+)?no\s+sense|not\s+clicking)/;
  let offTopicWords=/\b(capital|country|city|president|history|war|movie|song|celebrity|weather|sports|recipe|food|joke|dating|relationship|politics|geography|travel|game)\b/;
  if(offTopicWords.test(t)&&!mathWords.test(t))return false;
  if(/[0-9=+\-*/^√π∞<>≤≥%()[\]{}]/.test(t))return true;
  if(mathWords.test(t)||followUpWords.test(t)||conversationWords.test(t)||confusionWords.test(t))return true;
  let topicWords=String(q?.topic||"").toLowerCase().split(/[^a-z0-9]+/).filter(word=>word.length>3);
  return topicWords.some(word=>t.includes(word));
}
function coachReply(q,text){
  let t=text.toLowerCase();
  if(!isMathCoachMessage(text,q))return MATH_ONLY_COACH_REPLY;
  if(/answer|walk.?through|solve it|full solution/.test(t)){exam.assisted??={};exam.assisted[q.id]=true;return`Let’s walk through this exact question:\n\n${q.explanation}\n\nNow try explaining that last step in your own words—that’s the part that makes it stick.`}
  if(/another|example|different number/.test(t))return`${COACH_EXAMPLES[q.topic]||q.lesson}\n\nTry copying those same steps on the current question.`;
  if(/formula|rule|equation/.test(t))return`${COACH_FORMULAS[q.topic]||q.lesson}\n\nThe important part is choosing the formula first, then substituting carefully.`;
  if(/first|start|hint|next step/.test(t))return`Start here: ${q.lesson}\n\nDo only the first substitution or factoring step before worrying about the final answer.`;
  if(/why|how come/.test(t))return`The reason is that each algebra step must keep both sides equivalent. For this problem: ${q.explanation}`;
  if(/simpl|confus|understand|what does|huh|don'?t get|dont get|do not get|lost|no sense|not clicking/.test(t))return`Super simple version: ${COACH_FORMULAS[q.topic]||q.lesson}\n\nThink of it as one small job at a time. ${COACH_EXAMPLES[q.topic]||""}`;
  if(/check|my answer|correct/.test(t))return`I can help you check the method without judging the final answer yet. Tell me what your first step was, then compare it with this hint: ${q.lesson}`;
  if(/that'?s what i meant|meant to say|i meant|exactly|got it|makes sense|my bad|oops/.test(t))return`Got you—we’re on the same page. Let’s keep going with this ${q.topic} problem. ${q.lesson}`;
  return`I’m an offline coach, so I’m best at questions about this ${q.topic} problem. Here’s the key idea: ${q.lesson}\n\nTry asking “explain it simpler,” “show another example,” “what’s the first step?”, or “walk me through it.”`;
}
function wantsFullCoachSolution(text){return /answer|walk.?through|solve it|full solution/.test(text.toLowerCase())}
function buildCoachRequest(q,userText,messages){
  return{
    studentMessage:userText,
    styleMode:data.profile.voice||"formal",
    question:{
      topic:q.topic,
      difficulty:q.difficulty,
      prompt:q.prompt,
      answer:Array.isArray(q.answer)?q.answer[0]:q.answer,
      lesson:q.lesson,
      explanation:q.explanation
    },
    recentMessages:(messages||[]).slice(-8).map(message=>({
      role:message.role==="bot"?"tutor":"student",
      text:String(message.text||"").slice(0,1200)
    }))
  };
}
async function realCoachReply(q,text,messages){
  if(!isMathCoachMessage(text,q))return MATH_ONLY_COACH_REPLY;
  if(isOffline()||!functionsApi||!authUser||authUser.offline)return coachReply(q,text);
  try{
    let res=await callFn("generateWithOpenAI",buildCoachRequest(q,text,messages));
    return (res?.outputText||"").trim()||coachReply(q,text);
  }catch(error){
    console.warn("AI coach fallback:",error);
    return `${coachReply(q,text)}\n\n(P.S. The real AI coach could not connect, so I used the offline backup.)`;
  }
}
function renderCoach(){
  let q=exam.questions[exam.index],messages=exam.chats?.[q.id]||[],bestie=isBestieMode();
  let title=bestie?"✦ BESTIE MATH HOTLINE":"✦ AI Study Coach",subtitle=bestie?`${q.topic} • WE ARE NOT LOSING TO THIS QUESTION 🔥`:`${q.topic} • ask as many follow-ups as you need`;
  let quick=bestie?[["Explain it simpler","MAKE IT SUPER SIMPLE"],["What's the first step?","GIVE ME THE FIRST MOVE"],["Show another example","SHOW ME ANOTHER ONE"],["Walk me through it","WALK ME THROUGH THE WHOLE THING"]]:[["Explain it simpler","Explain it simpler"],["What's the first step?","First step"],["Show another example","Another example"],["Walk me through it","Full walkthrough"]];
  $("#lesson").innerHTML=`<div class="coach-head"><div><h3>${title}</h3><small>${subtitle}</small></div><button class="coach-close" type="button" aria-label="Close coach">×</button></div><div class="coach-messages">${messages.map(m=>`<div class="coach-message coach-${m.role}">${escapeHtml(m.text)}</div>`).join("")}</div><div class="coach-quick">${quick.map(([value,label])=>`<button type="button" data-coach="${escapeHtml(value)}">${label}</button>`).join("")}</div><form class="coach-form"><input id="coachInput" aria-label="Ask the Study Coach" placeholder="${bestie?"ASK THE BESTIE MATH HOTLINE…":"Ask a follow-up question…"}" autocomplete="off"><button>${bestie?"SEND IT":"Send"}</button></form><p class="coach-note">${bestie?"Math questions only • ask until it finally clicks ✨":"Uses the real AI coach when online. If the API is not ready, it falls back to the offline coach."}</p>`;
  $("#lesson").classList.remove("hidden");$(".coach-close").onclick=()=>$("#lesson").classList.add("hidden");$(".coach-form").onsubmit=e=>{e.preventDefault();sendCoach($("#coachInput").value)};$$("[data-coach]").forEach(b=>b.onclick=()=>sendCoach(b.dataset.coach));let box=$(".coach-messages");box.scrollTop=box.scrollHeight;
}
async function sendCoach(text){if(!text.trim())return;let q=exam.questions[exam.index],clean=text.trim();if(wantsFullCoachSolution(clean)){exam.assisted??={};exam.assisted[q.id]=true}exam.chats??={};exam.chats[q.id]??=[];exam.chats[q.id].push({role:"user",text:clean});let pending={role:"bot",text:isBestieMode()?"COOKING UP THE CLEAREST EXPLANATION… 🔥":"Thinking through this with you…"};exam.chats[q.id].push(pending);data.draft=exam;save();renderCoach();let reply=await realCoachReply(q,clean,exam.chats[q.id].filter(m=>m!==pending));pending.text=reply;data.draft=exam;save();renderCoach()}
function teach(){let q=exam.questions[exam.index],firstOpen=!exam.hints[q.id];exam.hints[q.id]=true;exam.chats??={};exam.chats[q.id]??=[{role:"bot",text:isBestieMode()?`OKAY BESTIE, WE ARE NOT LETTING THIS QUESTION WIN 🔥\n\n${q.lesson}\n\nTell me exactly where it got confusing and we’ll destroy that part together.`:`Let’s work on this together. ${q.lesson}\n\nWhat part feels confusing? You can keep asking until it makes sense.`}];data.draft=exam;save();if(firstOpen)trackActivity("coachOpened",{topic:q.topic,difficulty:q.difficulty});renderCoach()}
function startTimer(){clearInterval(timerId);updateTimer();timerId=setInterval(()=>{exam.seconds--;data.draft=exam;if(exam.seconds%10===0)save();updateTimer();if(exam.seconds<=0){clearInterval(timerId);finishExam(true)}},1000)}
function updateTimer(){let m=Math.floor(exam.seconds/60),s=exam.seconds%60;$("#timer strong").textContent=`${m}:${String(s).padStart(2,"0")}`;$("#timer").classList.toggle("urgent",exam.seconds<300)}
async function recheckAmbiguousAnswers(review){
  if(isOffline()||!functionsApi||!authUser||authUser.offline)return review;
  let candidates=review.map((item,reviewIndex)=>({item,reviewIndex})).filter(({item})=>item.type==="text"&&!item.correct&&String(item.userAnswer||"").trim()).slice(0,30);
  if(!candidates.length)return review;
  try{
    let request=callFn("gradeAnswersWithOpenAI",{items:candidates.map(({item})=>({topic:item.topic,prompt:item.prompt,expectedAnswer:item.answer,studentAnswer:item.userAnswer}))});
    let response=await Promise.race([request,new Promise((_,reject)=>setTimeout(()=>reject(new Error("Equivalent-answer check timed out.")),10000))]);
    (response?.verdicts||[]).forEach(verdict=>{let candidate=candidates[Number(verdict.index)];if(!candidate)return;let item=review[candidate.reviewIndex];item.aiEquivalent=verdict.equivalent===true;item.gradingNote=String(verdict.reason||"").slice(0,240);item.normalizedAnswer=String(verdict.normalizedAnswer||"").slice(0,240);if(item.aiEquivalent)item.correct=true});
  }catch(error){console.warn("Equivalent-answer fallback:",error)}
  return review;
}
async function finishExam(timedOut=false){
  if(!exam||exam.finishing)return;
  exam.finishing=true;clearInterval(timerId);data.draft=exam;save();
  let submitButton=$("#nextButton"),originalText=submitButton?.textContent||"";if(submitButton){submitButton.disabled=true;submitButton.textContent=isBestieMode()?"CHECKING EVERY FORM… ✨":"Checking equivalent answers…"}
  try{
    let review=buildExamReview(exam.questions,exam.answers,exam.hints,exam.assisted,exam.confidence||{}),ambiguousBefore=review.filter(item=>item.type==="text"&&!item.correct&&String(item.userAnswer||"").trim()).length;
    review=await recheckAmbiguousAnswers(review);
    let result={id:Date.now(),date:new Date().toISOString(),mode:exam.mode,selectedTopic:exam.selectedTopic,selectedDifficulty:exam.selectedDifficulty,learningSource:exam.learningSource||"setup",questionCount:exam.questionCount,timeLimitMinutes:exam.timeLimitMinutes,score:0,total:exam.questions.length,percent:0,grade:"",secondsUsed:Math.max(0,exam.totalSeconds-exam.seconds),hints:Object.keys(exam.hints).length,assisted:Object.keys(exam.assisted||{}).length,formulaOpens:exam.formulaOpens,unassisted:0,topics:{},answers:exam.answers,hinted:exam.hints,questions:exam.questions.map(q=>q.id),review,timedOut,gradingRechecked:ambiguousBefore,gradingUpgrades:review.filter(item=>item.aiEquivalent===true).length,markedForReview:Object.keys(exam.markedForReview||{}).length};
    result=regradeSavedResult(result);data.history.unshift(result);data.history=data.history.slice(0,100);data.draft=null;save();saveExamResultToCloud(result);trackActivity("testCompleted",{mode:exam.mode,topic:exam.selectedTopic||"Adaptive mix",difficulty:exam.selectedDifficulty||"Mixed",questionCount:exam.questions.length,timeLimitMinutes:exam.timeLimitMinutes,durationSeconds:result.secondsUsed,hintsUsed:result.hints,assistedCount:result.assisted,formulaOpens:result.formulaOpens,timedOut,source:exam.learningSource||"setup"});renderResults(result);showView("results");setTimeout(()=>playFeedback("complete"),timedOut?0:420);exam=null;
  }catch(error){console.error("Could not finish test:",error);if(exam){exam.finishing=false;data.draft=exam;save();if(exam.seconds>0)startTimer()}toast("Your work is still saved. Please try submitting again.")}
  finally{if(submitButton){submitButton.disabled=false;submitButton.textContent=originalText}}
}
function bestieResultTitle(percent){return percent>=95?"YOU ABSOLUTELY DEVOURED.":percent>=85?"OKAYYY, YOU COOKED.":percent>=75?"THE GLOW-UP IS GLOWING.":percent>=60?"PLOT TWIST: WE'RE STILL BUILDING.":"WE ARE NOT SPIRALING."}
function bestieResultMessage(result,weak){let name=bestieName().toUpperCase();if(result.percent>=95)return`${name}, ${result.percent}%?! THAT WAS NOT PRACTICE—THAT WAS A POWER MOVE. ABSOLUTELY ICONIC. 🔥`;if(result.percent>=80)return`${name}, YOU PULLED A ${result.percent}% AND THE MATH AURA IS LOUD. ${weak} is the next mini-boss, and you are READY. ✨`;if(result.percent>=60)return`${name}, ${result.percent}% IS REAL PROGRESS. ${weak} got a little spicy, but this is literally how the comeback arc starts. 💅`;return`${name}, BREATHE—A ${result.percent}% IS DATA, NOT YOUR DESTINY. We found the villain (${weak}), and now we know exactly what to defeat next. 🔥`}
function bestieNextStep(percent){return percent<60?"VILLAIN DETECTED. Relearn the core move, then clap back with one easy example.":percent<80?"THE GLOW-UP MISSION: crush two focused questions and watch this score rise.":"KEEP THE CROWN. Do one quick spaced-review question later. ✨"}
function renderConfidenceResult(result,weak){let box=$("#confidenceResult"),button=$("#practiceMissed"),summary=result.confidenceSummary||{},rated=Number(summary.rated)||0,confident=Number(summary.confident)||0,confidentAccuracy=confident?Math.round((Number(summary.confidentCorrect)||0)/confident*100):null,message,title;if(!rated){title="Add confidence next time";message="Before moving on, tap Guessing, Not sure, or Confident. That helps separate a knowledge gap from a simple slip."}else if(summary.confidentWrong){title=`${summary.confidentWrong} confident mistake${summary.confidentWrong===1?"":"s"} found`;message="These are the highest-value questions to review: the answer felt right, so correcting the idea now prevents the same mistake later."}else if(summary.unsureCorrect||summary.guessingCorrect){title="You knew more than you thought";message=`You got ${(summary.unsureCorrect||0)+(summary.guessingCorrect||0)} answer${(summary.unsureCorrect||0)+(summary.guessingCorrect||0)===1?"":"s"} right while unsure. Your confidence is catching up to your skill.`}else{title="Confidence matched your work";message=confidentAccuracy==null?"Keep rating your confidence so the pattern becomes more useful.":`You were correct on ${confidentAccuracy}% of the answers you marked Confident.`}box.innerHTML=`<div class="learning-signal"><span class="signal-icon" aria-hidden="true">◎</span><div><strong>${escapeHtml(title)}</strong><p>${escapeHtml(message)}</p><div class="signal-chips"><span>${rated} rated</span><span>${summary.confidentWrong||0} confident mistakes</span><span>${(summary.unsureCorrect||0)+(summary.guessingCorrect||0)} surprise wins</span></div></div></div>`;let missed=result.total-result.score;button.classList.toggle("hidden",missed<=0);if(missed>0){let percent=result.topics?.[weak]?.percent??0,difficulty=percent<45?"Easy":percent<75?"Medium":result.selectedDifficulty||"Medium";button.textContent=`Practice ${weak} with fresh questions →`;button.onclick=()=>launchFocusedPractice(weak,difficulty,"results retry",5,10)}}
function renderResults(r){
  r=regradeSavedResult(r);
  let topics=r.topics||{},bestie=isBestieMode(),weak=Object.entries(topics).sort((a,b)=>a[1].percent-b[1].percent)[0]?.[0]||"this topic";
  $("#resultTitle").textContent=bestie?bestieResultTitle(r.percent):"Exam complete.";
  $("#resultMessage").textContent=bestie?bestieResultMessage(r,weak):`${data.profile.name}, you scored ${r.percent}%. Your next recommended focus is ${weak}.`;
  $("#resultPercent").textContent=`${r.percent}%`;
  $("#resultGrade").textContent=r.grade;
  $(".score-ring").style.setProperty("--score",`${r.percent*3.6}deg`);
  let used=Number(r.secondsUsed)||0,mins=Math.floor(used/60),secs=used%60;
  $("#statCards").innerHTML=stats([[bestie?"POINTS ATE":"Points",`${r.score} / ${r.total}`],[bestie?"LOCK-IN TIME":"Time used",`${mins}:${String(secs).padStart(2,"0")}`],[bestie?"BESTIE SOS CALLS":"Hints used",String(r.hints||0)],[bestie?"SOLO SLAY":"Unassisted",`${r.unassisted||0}%`]]);
  $("#topicBreakdown").innerHTML=Object.entries(topics).map(([n,t])=>topicRow(n,t.percent)).join("")||`<p class="fine-print left">No topic breakdown was saved for this exam.</p>`;
  $("#nextSteps").innerHTML=Object.entries(topics).sort((a,b)=>a[1].percent-b[1].percent).slice(0,3).map(([n,t])=>`<div class="next-step"><strong>${n}</strong><span>${bestie?bestieNextStep(t.percent):t.percent<60?"Relearn the core method, then try an easier example.":t.percent<80?"Do two focused practice questions.":"Keep it fresh with spaced review."}</span></div>`).join("")||`<p class="fine-print left">Complete another exam to receive a study suggestion.</p>`;
  renderConfidenceResult(r,weak);
  let reviewItems=Array.isArray(r.review)?r.review:[];
  $("#reviewList").innerHTML=reviewItems.length?reviewItems.map((q,i)=>{let a=q.userAnswer===""?"No answer":q.userAnswer,correct=answerText(q),answerLine=q.correct?`Your answer: ${escapeHtml(a)} · <strong>Accepted ✓</strong>`:`Your answer: ${escapeHtml(a)} · Expected answer: ${escapeHtml(correct)}`,equivalentNote=q.aiEquivalent?`<p class="grading-note">Equivalent form accepted after a second math check${q.gradingNote?`: ${escapeHtml(q.gradingNote)}`:"."}</p>`:"",confidenceTag=q.confidence?`<span class="review-confidence ${q.confidence}">${escapeHtml(confidenceLabel(q.confidence))}</span>`:"",mistakeNote=!q.correct&&q.mistake?`<p class="mistake-note"><strong>Pattern to watch:</strong> ${escapeHtml(q.mistake)}</p>`:"";return `<div class="review-item"><p class="${q.correct?"correct-text":"wrong-text"}"><strong>${i+1}. ${q.correct?"Correct":"Review"} — ${escapeHtml(q.topic)}</strong>${confidenceTag}</p><p>${escapeHtml(q.prompt)}</p><p>${answerLine}</p>${equivalentNote}${mistakeNote}<p>${escapeHtml(q.explanation)}</p></div>`}).join(""):`<p class="fine-print left">This older exam has its score saved, but its detailed question review was not stored.</p>`;
  $("#reviewList").classList.add("hidden");
  $("#toggleReview").textContent=bestie?"SHOW ME THE RECEIPTS":"Show review";
}
function stats(items){return items.map(([a,b])=>`<div class="stat-card"><small>${a}</small><strong>${b}</strong></div>`).join("")}
function topicRow(n,p){return `<div class="topic-row"><span>${n}</span><div class="mini-bar"><i style="width:${p}%"></i></div><b>${p}%</b></div>`}
function openSavedResult(id){let result=data.history.find(item=>String(item.id)===String(id));if(!result){toast("That saved result could not be found.");return}renderResults(result);showView("results")}
function renderMistakeLab(profile){let box=$("#mistakeLab"),topics=Object.values(profile.topics).filter(topic=>topic.wrongCount>0).sort((a,b)=>Number(b.due)-Number(a.due)||a.accuracy-b.accuracy||b.wrongCount-a.wrongCount).slice(0,4);if(!topics.length){box.innerHTML=`<div class="empty-learning"><span>✦</span><strong>Your Mistake Lab is clear</strong><p>When a question trips you up, the app will schedule a fresh review here instead of making you repeat the exact same question.</p></div>`;return}box.innerHTML=`<div class="mistake-list">${topics.map(topic=>{let status=topic.due?"Due now":`Review ${new Date(topic.dueAt).toLocaleDateString()}`,difficulty=topic.accuracy<45?"Easy":topic.accuracy<75?"Medium":topic.lastDifficulty||"Medium";return `<div class="mistake-topic"><div><strong>${escapeHtml(topic.topic)}</strong><span>${topic.wrongCount} learning moment${topic.wrongCount===1?"":"s"} · ${topic.accuracy}% lifetime accuracy</span></div><span class="due-pill ${topic.due?"due":"scheduled"}">${escapeHtml(status)}</span><button class="soft" type="button" data-review-topic="${escapeHtml(topic.topic)}" data-review-difficulty="${escapeHtml(difficulty)}">Practice fresh questions</button></div>`}).join("")}</div>`;$$('[data-review-topic]').forEach(button=>button.onclick=()=>launchFocusedPractice(button.dataset.reviewTopic,button.dataset.reviewDifficulty,"mistake lab",5,10))}
function renderConfidenceInsights(confidence){let box=$("#confidenceInsights"),rated=Number(confidence.rated)||0;if(!rated){box.innerHTML=`<div class="empty-learning"><span>◎</span><strong>Build your confidence compass</strong><p>Rate a few answers during your next test. The app will find confident mistakes and answers you knew even while doubting yourself.</p></div>`;return}let confident=Number(confidence.confident)||0,accuracy=confident?Math.round((Number(confidence.confidentCorrect)||0)/confident*100):0,surprise=(Number(confidence.unsureCorrect)||0)+(Number(confidence.guessingCorrect)||0);box.innerHTML=`<div class="confidence-summary"><div><small>Confidence accuracy</small><strong>${confident?`${accuracy}%`:"—"}</strong><span>when marked Confident</span></div><div><small>Priority reviews</small><strong>${confidence.confidentWrong||0}</strong><span>confident mistakes</span></div><div><small>Hidden strength</small><strong>${surprise}</strong><span>correct while unsure</span></div></div><p class="confidence-advice">${confidence.confidentWrong?"Start with confident mistakes—they reveal misconceptions faster than ordinary slips.":surprise?"Your skill is ahead of your confidence. Keep practicing retrieval before checking notes.":"Your confidence and accuracy are lining up well. Keep calibrating."}</p>`}
function renderDashboard(){
  let h=data.history,name=data.profile.name||"Student",bestie=isBestieMode(),avg=h.length?Math.round(h.reduce((sum,item)=>sum+(Number(item.percent)||0),0)/h.length):0,best=h.length?Math.max(...h.map(item=>Number(item.percent)||0)):0,streak=practiceStreak(h),minutes=Math.round(h.reduce((sum,item)=>sum+(Number(item.secondsUsed)||0),0)/60),profile=learningProfile(h),aggregate=overallTopicPerformance(h);
  $("#dashboardTitle").textContent=bestie?(h.length?`${name.toUpperCase()}, THE GLOW-UP IS GLOWING ✨`:`${name.toUpperCase()}, YOUR ALGEBRA ERA STARTS NOW 🔥`):(h.length?`${name}, you're building momentum.`:"Your progress starts here.");
  $("#dashboardStats").innerHTML=stats([[bestie?"TESTS DEVOURED":"Exams completed",h.length],[bestie?"LOCK-IN STREAK":"Practice streak",`${streak.current} day${streak.current===1?"":"s"}`],[bestie?"FOCUS MINUTES":"Time practiced",`${minutes} min`],[bestie?"AVERAGE SLAY":"Average score",`${avg}%`],[bestie?"PERSONAL CROWN":"Personal best",`${best}%`]]);
  renderMistakeLab(profile);renderConfidenceInsights(profile.confidence);
  let recent=[...h].slice(0,10).reverse();$("#scoreChart").innerHTML=recent.length?recent.map((result,index)=>`<div class="chart-col"><div class="chart-bar" style="height:${Math.max((Number(result.percent)||0)*1.8,5)}px"><span>${result.percent}</span></div>D${h.length-recent.length+index+1}</div>`).join(""):`<p class="fine-print">Complete your first exam to see a trend.</p>`;
  $("#masteryList").innerHTML=Object.keys(aggregate).length?Object.entries(aggregate).sort((a,b)=>a[0].localeCompare(b[0])).map(([topic,item])=>topicRow(topic,item.percent)).join(""):`<p class="fine-print">Topic mastery will appear after your first exam.</p>`;
  $("#historyList").innerHTML=h.length?h.slice(0,20).map((result,index)=>`<div class="history-row saved-result-row"><strong>Exam ${h.length-index}</strong><span>${new Date(result.date).toLocaleDateString()}</span><span>${result.percent}% · ${escapeHtml(result.grade)}</span><button class="soft" type="button" data-result-id="${escapeHtml(result.id)}">${bestie?"SHOW THE RECEIPTS":"View results"}</button></div>`).join(""):`<p class="fine-print">No saved sessions yet. Completed results will be stored here.</p>`;
  $$('[data-result-id]').forEach(button=>button.onclick=()=>openSavedResult(button.dataset.resultId));
}
function topicTestResult(name,pass,detail=""){return{ name, pass, detail }}
function uniquePromptCount(questions){return new Set(questions.map(q=>q.prompt)).size}
function renderTopicTests(run=false){let summary=$("#topicTestSummary"),list=$("#topicTestResults");if(!summary||!list)return;if(!run){summary.textContent="Click “Run topic tests” to check the app.";list.innerHTML="";return}let originalLog=JSON.parse(JSON.stringify(data.generatorLog||{})),topics=allTopics(),results=[];try{results.push(topicTestResult("Topic list includes all Algebra 2 subjects",topics.length===11,`${topics.length} topics found`));for(let topic of topics){let qs=chooseTopicQuestions(topic,12,"Warm-up",{remember:false});results.push(topicTestResult(`${topic}: creates 12 unique questions`,qs.length===12&&uniquePromptCount(qs)===12,`${uniquePromptCount(qs)} unique prompts`));results.push(topicTestResult(`${topic}: keeps questions in the selected topic`,qs.every(q=>q.topic===topic),qs.map(q=>q.topic).filter(t=>t!==topic).join(", ")||"all matched"));results.push(topicTestResult(`${topic}: questions have answers and explanations`,qs.every(q=>q.answer&&q.lesson&&q.explanation&&q.prompt),"shape check"))}for(let topic of topics){data.generatorLog={usedPromptKeys:[],sessionCounter:0};let first=chooseTopicQuestions(topic,10,"Medium"),second=chooseTopicQuestions(topic,10,"Medium"),secondPrompts=new Set(second.map(q=>q.prompt)),overlap=first.filter(q=>secondPrompts.has(q.prompt));results.push(topicTestResult(`${topic}: back-to-back tests do not repeat`,overlap.length===0,`${overlap.length} repeats`))}data.generatorLog={usedPromptKeys:[],sessionCounter:0};let exponents=chooseTopicQuestions("Exponential Functions",25,"Warm-up",{remember:false}),logLeak=exponents.find(q=>/log/i.test(`${q.prompt} ${q.lesson} ${q.explanation}`));results.push(topicTestResult("Exponential Functions does not include logs",!logLeak,logLeak?.prompt||"clean"));let logs=chooseTopicQuestions("Logarithms",12,"Warm-up",{remember:false});results.push(topicTestResult("Logarithms includes actual log questions",logs.some(q=>/log base/i.test(q.prompt)),"log prompt check"));let mix=chooseQuestions();results.push(topicTestResult("Adaptive mix creates 10 unique questions",mix.length===10&&uniquePromptCount(mix)===10,`${uniquePromptCount(mix)} unique prompts`))}catch(error){results.push(topicTestResult("Test runner crashed",false,error.message))}finally{data.generatorLog=originalLog;save()}let passed=results.filter(r=>r.pass).length;summary.textContent=`${passed} / ${results.length} tests passed.`;summary.className=`test-summary ${passed===results.length?"test-pass":"test-fail"}`;list.innerHTML=results.map(r=>`<div class="test-row ${r.pass?"test-pass":"test-fail"}"><strong>${r.pass?"✓":"✕"} ${escapeHtml(r.name)}</strong><span>${escapeHtml(r.detail)}</span></div>`).join("")}
async function testAiModels(){
  let box=$("#modelTestResults"),button=$("#testAiModels");
  if(!box||!button)return;
  if(!isAdminEmail(authUser?.email)){box.innerHTML=`<p class="fine-print">Admin only.</p>`;return}
  button.disabled=true;
  box.innerHTML=`<div class="test-summary">Testing Basic and Premium models…</div>`;
  try{
    let data=await callFn("adminTestModels"),results=data.results||[];
    box.innerHTML=`<div class="test-summary ${data.ok?"test-pass":"test-fail"}">${data.ok?"Both models responded.":"One or more models failed."}</div>`+
      results.map(r=>`<div class="test-row ${r.ok?"test-pass":"test-fail"}"><strong>${r.ok?"✓":"✕"} ${escapeHtml(r.label)} · ${escapeHtml(r.model)}</strong><span>${r.ok?`${Math.round(r.elapsedMs||0)} ms · ${escapeHtml(r.outputText||"OK")}`:escapeHtml(r.error||"Failed")}</span></div>`).join("");
    toast(data.ok?"AI models are working.":"Model test found a problem.");
  }catch(error){
    box.innerHTML=`<div class="test-summary test-fail">Could not run the model test.</div><div class="test-row test-fail"><strong>✕ Firebase Function error</strong><span>${escapeHtml(error.message||String(error))}</span></div>`;
    toast("Could not test AI models.");
  }finally{
    button.disabled=false;
  }
}
function openFormula(){if(exam){exam.formulaOpens++;data.draft=exam;save()}trackActivity("formulaOpened",{source:exam?"test":"navigation",topic:exam?.questions?.[exam.index]?.topic||""});$("#formulaModal").showModal()}
function saveAndExitExam(){if(!exam)return;clearInterval(timerId);exam.finishing=false;data.draft=exam;save();trackActivity("testSaved",{mode:exam.mode,topic:exam.selectedTopic||"Adaptive mix",difficulty:exam.selectedDifficulty||"Mixed",questionCount:exam.questions?.length||0,durationSeconds:Math.max(0,(exam.totalSeconds||0)-(exam.seconds||0))});showView("home");toast(isBestieMode()?"SAVED! THE COMEBACK ARC IS READY ✨":"Exam saved. You can resume it from Home.")}
function openCreatorBio(){let modal=$("#creatorBioModal");if(modal?.showModal)modal.showModal()}
function confirmSignOut(){let modal=$("#signOutModal");if(modal?.showModal)modal.showModal();else toast("Please refresh this browser before signing out.")}
function finishSignOut(){let modal=$("#signOutModal");if(modal?.close)modal.close();data.offlineAccount=null;save();let auth=fb?.auth();if(auth)auth.signOut();else{authUser=null;account=null;renderAccount();forceAuthGate(true)}}
function confirmClearData(){let modal=$("#clearDataModal");if(modal?.showModal)modal.showModal();else clearLocalData()}
function clearLocalData(){let modal=$("#clearDataModal");if(modal?.close)modal.close();localStorage.removeItem(KEY);data=load();applyProfile();renderDashboard();updateResumeButton();toast("Local data cleared.")}
function toast(s){$("#toast").textContent=s;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),1800)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function forceAuthGate(show){let gate=$("#authGate");if(gate){gate.classList.toggle("hidden",!show);gate.style.display=show?"grid":"none";gate.setAttribute("aria-hidden",show?"false":"true")}document.body.classList.toggle("signed-in",!show);$("#signOutButton")?.classList.toggle("hidden",show)}
async function applySignedInUser(user){
  if(accountUnsub){accountUnsub();accountUnsub=null}
  if(!user){authUser=null;if(isOffline()&&restoreOfflineSession())return;account=null;renderAccount();forceAuthGate(true);return}
  authUser=user;forceAuthGate(false);
  if(isOffline()){account=data.offlineAccount?.uid===user.uid?{...data.offlineAccount}:account;rememberOfflineAccount();renderAccount();showAuthMessage("Offline Mode: using the account saved on this device.");return}
  account=await syncAccount();
  if(!account){account=data.offlineAccount?.uid===user.uid?{...data.offlineAccount}:null;if(!account)throw new Error("Could not load your account.")}
  renderAccount();rememberOfflineAccount();
  if(trackedAppOpenUid!==user.uid){trackedAppOpenUid=user.uid;trackActivity("appOpened",{source:"web-app"})}
  flushPendingActivity();let premium=account?.accountType==="premium"||account?.premiumStatus==="approved"||isAdminEmail(user.email);toast(`${premium?"Premium/Admin":"Basic"} signed in`);syncExamResultsWithCloud();
}
async function initFirebaseAuth(){
  updateConnectionStatus();
  if(!firebaseConfigured()){if(isOffline()&&restoreOfflineSession())return;forceAuthGate(true);showAuthMessage(isOffline()?"Connect once and sign in before using Offline Mode.":"Firebase is not configured yet.");return}
  if(!fb){firebase.initializeApp(window.FIREBASE_CONFIG);fb=firebase;functionsApi=firebase.functions();await firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(()=>{})}
  firebase.auth().getRedirectResult().then(result=>{if(result?.user)applySignedInUser(result.user)}).catch(error=>showAuthMessage(error.message||"Google sign-in could not finish."));
  firebase.auth().onAuthStateChanged(user=>applySignedInUser(user).catch(error=>{if(!(isOffline()&&restoreOfflineSession()))showAuthMessage(error.message||"Could not load your account.")}));
  setTimeout(()=>{let user=firebase.auth().currentUser;if(user)applySignedInUser(user).catch(()=>{});else if(isOffline())restoreOfflineSession()},1000);
}
async function signInProvider(){if(isOffline()){showAuthMessage("Connect to the internet to sign in. After that, this device can use Offline Mode.");return}if(!fb)return;try{showAuthMessage("Opening secure Google sign-in...");let provider=new firebase.auth.GoogleAuthProvider();provider.setCustomParameters({prompt:"select_account"});let result=await firebase.auth().signInWithPopup(provider);if(result?.user)await applySignedInUser(result.user)}catch(error){if(error.code==="auth/popup-blocked"){showAuthMessage("Your browser stopped the Google sign-in window. Open this page directly in Safari or Chrome, then try again.")}else if(["auth/popup-closed-by-user","auth/cancelled-popup-request"].includes(error.code)){showAuthMessage("The Google sign-in window closed before it finished. If you saw ‘Connection Is Not Private,’ Xfinity is still blocking Firebase—do not continue past that warning.")}else if(error.code==="auth/operation-not-supported-in-this-environment"){showAuthMessage("Google does not allow sign-in inside this in-app browser. Open the app’s website directly in Safari or Chrome to sign in safely.")}else if(error.code==="auth/network-request-failed"){showAuthMessage("Google sign-in could not reach Firebase. Try cellular data, or allow the Firebase address in Xfinity Advanced Security.")}else{showAuthMessage(error.message||"Sign-in failed.")}}}
async function reconnectAfterOffline(){updateConnectionStatus();toast("Back online • syncing saved progress…");if(firebaseConfigured()){if(!fb)await initFirebaseAuth();let user=fb?.auth().currentUser;if(user)await applySignedInUser(user)}syncExamResultsWithCloud()}
function registerOfflineApp(){if(!("serviceWorker"in navigator))return;navigator.serviceWorker.register("./sw.js?v=91").then(()=>navigator.serviceWorker.ready).then(()=>{if(!localStorage.getItem("algebraOfflineReadyV91")){localStorage.setItem("algebraOfflineReadyV91","1");if(!isOffline())toast("Offline Mode is ready on this device.")}}).catch(error=>console.warn("Offline setup:",error))}
["soundEffects","hapticEffects","quietMode"].forEach(id=>$(`#${id}`).onchange=changeFeedbackSetting);
document.addEventListener("click",event=>{let button=event.target.closest("[data-view],#resumeExam,#makeWorksheet,#teachButton,#formulaTop,#formulaExam,#prevButton,#exitExam,#signOutButton,#creatorCredit");if(button)playFeedback("tap")});
window.addEventListener("offline",()=>{updateConnectionStatus();toast("Offline Mode • tests and progress still work.")});
window.addEventListener("online",()=>reconnectAfterOffline().catch(error=>console.warn("Reconnect sync:",error)));
window.addEventListener("focus",()=>{if(!isOffline()&&authUser&&!authUser.offline)syncAccount().catch(()=>{})});
window.addEventListener("load",()=>{$("#printWorksheet").onclick=printCurrentWorksheet;$("#exitExam").onclick=saveAndExitExam;$("#markReview").onclick=toggleMarkForReview;$("#startDailyMission").onclick=startDailyMission;renderLearningMission()});
$("#creatorCredit").onclick=openCreatorBio;
$("#closeCreatorBio").onclick=()=>$("#creatorBioModal").close();
$$("[data-view]").forEach(b=>b.onclick=()=>showView(b.dataset.view));$("#setupForm").onsubmit=startExam;$("#resumeExam").onclick=resumeExam;$("#makeWorksheet").onclick=makeWorksheet;$("#printWorksheet").onclick=()=>window.print();$("#googleSignIn").onclick=()=>signInProvider("google");$("#signOutButton").onclick=confirmSignOut;$("#cancelSignOut").onclick=()=>$("#signOutModal").close();$("#staySignedIn").onclick=()=>$("#signOutModal").close();$("#confirmSignOut").onclick=finishSignOut;$("#clearData").onclick=confirmClearData;$("#cancelClearData").onclick=()=>$("#clearDataModal").close();$("#keepData").onclick=()=>$("#clearDataModal").close();$("#confirmClearData").onclick=clearLocalData;$("#upgradePremium").onclick=requestPremium;$("#refreshAdmin").onclick=renderAdmin;$("#testAiModels").onclick=testAiModels;$("#themeSelect").onchange=e=>{applyTheme(e.target.value);data.profile.theme=e.target.value;save()};$("#voiceMode").onchange=applyVoicePreview;["examMode","topicSelect","topicDifficulty"].forEach(id=>$(`#${id}`).onchange=updateSetupMode);["topicQuestionCount","topicTestMinutes"].forEach(id=>$(`#${id}`).oninput=updateSetupMode);$("#nextButton").onclick=next;$("#prevButton").onclick=()=>{if(exam.index){exam.index--;renderQuestion()}};$("#teachButton").onclick=teach;$("#formulaTop").onclick=openFormula;$("#formulaExam").onclick=openFormula;$("#closeFormula").onclick=()=>$("#formulaModal").close();$("#exitExam").onclick=()=>{clearInterval(timerId);data.draft=exam;save();showView("home");toast(isBestieMode()?"SAVED! THE COMEBACK ARC IS READY ✨":"Exam saved. You can resume it from Home.")};$("#toggleReview").onclick=()=>{let x=$("#reviewList"),hidden;x.classList.toggle("hidden");hidden=x.classList.contains("hidden");$("#toggleReview").textContent=isBestieMode()?(hidden?"SHOW ME THE RECEIPTS":"HIDE THE RECEIPTS"):(hidden?"Show review":"Hide review")};applyProfile();updateResumeButton();renderDashboard();updateConnectionStatus();initFirebaseAuth();registerOfflineApp();

