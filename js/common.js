const T = {
 hi:{title:"SD Close",student:"विद्यार्थी Login",admin:"Admin Login",email:"ईमेल",password:"पासवर्ड",name:"पूरा नाम",login:"Login",register:"नया खाता बनाएँ",forgot:"पासवर्ड भूल गए?",logout:"Logout",save:"सेव करें",saved:"सेव हो गया",
  rule:"पासवर्ड कम-से-कम 8 अक्षर: बड़ा, छोटा अक्षर, अंक और चिन्ह",check:"ईमेल में आया link खोलकर खाता पक्का करें।",sent:"अगर खाता मौजूद है तो recovery link ईमेल पर भेज दिया गया है।",newpw:"नया पासवर्ड",changed:"पासवर्ड बदल गया, अब Login करें।",
  needEmail:"पहले ईमेल लिखें",off:"आपका खाता बंद है। Admin से संपर्क करें।",denied:"इस खाते को Admin अनुमति नहीं है।",setup:"js/config.js में Supabase anon key डालें।",wait:"रुकिए…",sid:"Student ID",copy:"कॉपी",profile:"मेरी Profile",soon:"अभी चालू नहीं",search:"नाम, ईमेल या ID से खोजें",students:"विद्यार्थी",activate:"चालू करें",deactivate:"बंद करें",none:"कोई विद्यार्थी नहीं मिला",confirm:"क्या आप पक्का करना चाहते हैं?",
  mobile:"मोबाइल",dob:"जन्म तिथि",state:"राज्य",district:"ज़िला",school:"School / College",board:"Board / University",education_level:"शिक्षा स्तर",class_course:"कक्षा / Course",subjects:"विषय",academic_session:"सत्र",courses:"Courses",pdfs:"PDF",quiz:"Quiz",payments:"Payments"},
 en:{title:"SD Close",student:"Student Login",admin:"Admin Login",email:"Email",password:"Password",name:"Full name",login:"Login",register:"Create account",forgot:"Forgot password?",logout:"Logout",save:"Save",saved:"Saved",
  rule:"Password: 8+ characters with upper, lower, number and symbol",check:"Open the link sent to your email to confirm.",sent:"If the account exists, a recovery link has been emailed.",newpw:"New password",changed:"Password changed. Please log in.",
  needEmail:"Enter your email first",off:"Your account is deactivated. Contact Admin.",denied:"This account has no Admin access.",setup:"Add the Supabase anon key in js/config.js.",wait:"Please wait…",sid:"Student ID",copy:"Copy",profile:"My Profile",soon:"Not yet enabled",search:"Search name, email or ID",students:"Students",activate:"Activate",deactivate:"Deactivate",none:"No students found",confirm:"Are you sure?",
  mobile:"Mobile",dob:"Date of birth",state:"State",district:"District",school:"School / College",board:"Board / University",education_level:"Education level",class_course:"Class / Course",subjects:"Subjects",academic_session:"Session",courses:"Courses",pdfs:"PDF",quiz:"Quiz",payments:"Payments"}
};
let lang = localStorage.getItem("sdc_lang") === "en" ? "en" : "hi";
const t = k => T[lang][k] || k;
const $ = id => document.getElementById(id);
function applyLang(){
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  const b = $("lang"); if (b) b.textContent = lang === "hi" ? "English" : "हिंदी";
}
function toggleLang(){ lang = lang === "hi" ? "en" : "hi"; localStorage.setItem("sdc_lang", lang); applyLang(); document.dispatchEvent(new Event("sdc-lang")); }
function msg(text, bad){ const m = $("msg"); m.textContent = text || ""; m.className = bad ? "bad" : "ok"; }
const strong = p => p.length >= 8 && /[a-z]/.test(p) && /[A-Z]/.test(p) && /\d/.test(p) && /[^A-Za-z0-9]/.test(p);
const ready = !!window.supabase && /^[\x21-\x7e]{20,}$/.test(window.SDC_CONFIG.anonKey);
const db = ready ? window.supabase.createClient(SDC_CONFIG.url, SDC_CONFIG.anonKey) : null;
document.addEventListener("DOMContentLoaded", () => {
  applyLang();
  if ($("lang")) $("lang").onclick = toggleLang;
  if (!db) msg(t("setup"), true);
});
