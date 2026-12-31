import assert from "node:assert/strict";
import {registerHooks} from "node:module";
import {fileURLToPath,pathToFileURL} from "node:url";
import {resolve} from "node:path";
const root=fileURLToPath(new URL("../src/",import.meta.url));
registerHooks({resolve(specifier,context,next){return specifier.startsWith("@/")?next(pathToFileURL(resolve(root,specifier.slice(2)+".ts")).href,context):next(specifier,context);}});
const {getLeadSettings,validateLead,readLeadBody,leadBodyLimit}=await import("../src/lib/lead-intake.ts");
const env={CODERA_LEADS_ENABLED:"true",VERCEL_ENV:"production",CODERA_LEADS_WEBHOOK_URL:"https://example.invalid/receiver",CODERA_LEADS_WEBHOOK_TOKEN:"synthetic-test-secret-123456",CODERA_LEADS_CONSENT_VERSION:"test-v1",CODERA_LEADS_PRIVACY_URL:"https://www.kodera.pro/privacy/"};
Object.assign(process.env,env);
assert(getLeadSettings(),"Valid configuration (no network)");
for(const [key,value] of [["CODERA_LEADS_ENABLED","false"],["VERCEL_ENV","preview"],["VERCEL_ENV","development"],["CODERA_LEADS_PRIVACY_URL","https://example.invalid/privacy/"],["CODERA_LEADS_PRIVACY_URL","https://www.kodera.pro/privacy/?redirect=x"],["CODERA_LEADS_PRIVACY_URL",""],["CODERA_LEADS_WEBHOOK_URL","http://example.invalid/"],["CODERA_LEADS_WEBHOOK_TOKEN","short"]]){
 process.env[key]=value;assert.equal(getLeadSettings(),null,key);process.env[key]=env[key];
}
const active=new Set(["remont-kofemashin"]);
const input={id:"00000000-0000-4000-8000-000000000000",city:"grodno",appliance:"remont-kofemashin",brand:"TEST",model:"QA",issue:"Synthetic test",phone:"+375 29 000 00 00",consent:true,consentVersion:"test-v1",website:""};
assert(validateLead(input,active,"test-v1"));
for(const invalid of [{city:"minsk"},{appliance:"unknown"},{consent:false},{consentVersion:"old"},{website:"bot"},{issue:""},{phone:"invalid"},{brand:"x".repeat(71)},{issue:"x".repeat(501)}])assert.equal(validateLead({...input,...invalid},active,"test-v1"),null,JSON.stringify(invalid));
const request=body=>new Request("http://localhost/api/leads/",{method:"POST",body,headers:{"content-type":"application/json"}});
assert.deepEqual(await readLeadBody(request(JSON.stringify(input))),input);
await assert.rejects(readLeadBody(request("x".repeat(leadBodyLimit+1))),RangeError);
await assert.rejects(readLeadBody(request("{")),SyntaxError);
console.log("OK: offline lead configuration, validation and body limits; no outbound delivery.");
