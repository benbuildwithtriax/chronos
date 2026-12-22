export const SPLASH_SESSION_KEY = "chronos-entered";
export const SPLASH_VISITED_KEY = "chronos-visited";

/**
 * Runs before first paint (see layout.tsx). It decides whether the opening
 * sequence shows at all: only on the homepage, only once per browser session.
 * Storage errors (private mode, blocked cookies) simply mean no splash.
 */
export const splashBootScript = `try{if(location.pathname==="/"&&!sessionStorage.getItem("${SPLASH_SESSION_KEY}")){var d=document.documentElement;d.classList.add("splash");if(localStorage.getItem("${SPLASH_VISITED_KEY}"))d.classList.add("splash-returning")}}catch(e){}`;
