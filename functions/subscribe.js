// Cloudflare Pages runs this instead of worker.js; it's the same sign-up.
import { subscribe } from "../worker.js";

export const onRequestPost = ({ request }) => subscribe(request);
