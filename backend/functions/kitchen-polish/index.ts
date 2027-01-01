// Self-contained Deno entry point. Disabled in this release, even if secrets exist.
// Remove release gate only after privacy, pricing, model and live member tests.
import {createHandler} from './core.mjs';
const RELEASE_APPROVED=false;
Deno.serve(createHandler({env:(name:string)=>name==='KITCHEN_AI_ENABLED'&&!RELEASE_APPROVED?undefined:Deno.env.get(name)}));
