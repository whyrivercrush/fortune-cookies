/* eslint-disable */
      /* This is a auto generated file for building the project */ 


      import { Fragment, useState, useEffect } from "react";
      import { useResource, useVariableState } from "@webstudio-is/react-sdk/runtime";
      import { Body as Body, Link as Link } from "@webstudio-is/sdk-components-react-router";
import { Box as Box, Slot as Slot, Heading as Heading, Paragraph as Paragraph, Text as Text, HtmlEmbed as HtmlEmbed, Image as Image, Span as Span, Fragment as Fragment_1, List as List, ListItem as ListItem, Button as Button } from "@webstudio-is/sdk-components-react";
import { Accordion as Accordion, AccordionItem as AccordionItem, NavigationMenu as NavigationMenu, NavigationMenuList as NavigationMenuList, NavigationMenuItem as NavigationMenuItem, Dialog as Dialog, DialogTrigger as DialogTrigger, DialogOverlay as DialogOverlay, DialogContent as DialogContent, DialogClose as DialogClose } from "@webstudio-is/sdk-components-react-radix";


      export const projectId = "9fca5ea8-63e0-488b-9e9d-6e47c480444f";

      export const lastPublished = "2026-06-05T18:01:18.498Z";

      export const siteName = undefined;

      export const breakpoints = [{"id":"jAWQK3_7D18H_5v0pK0z4"},{"id":"mONS0so-VrF1uS9rPlVcF","maxWidth":991},{"id":"zGIdqUzdPde7sHmF0aRQP","maxWidth":767},{"id":"wP-rcJFENR2yn86VzREAn","maxWidth":479}];

      export const favIconAsset: string | undefined =
        "cookie-favicon.svg";

      // Font assets on current page (can be preloaded)
      export const pageFontAssets: string[] =
        []

      export const pageBackgroundImageAssets: string[] =
        ["Flash_Light_VUVWt6WbLiaeKmTvGFlvl.svg","Background_g9dEsGQmYXW2awwLY55Xr.svg"]

      
            

            export const CustomCode = () => {
              useEffect(function(){var t=setInterval(function(){var c=document.querySelector('[data-carousel]');if(c&&!c._carouselInit){c._carouselInit=1;clearInterval(t);c.style.scrollBehavior='auto';c.innerHTML+=c.innerHTML;var origW=c.scrollWidth/2;var paused=false;var raf=null;var speed=1.2;function step(){if(!paused){c.scrollLeft+=speed;if(c.scrollLeft>=origW){c.scrollLeft-=origW}if(c.scrollLeft<0)c.scrollLeft=0}raf=requestAnimationFrame(step)}function resume(){if(raf)cancelAnimationFrame(raf);raf=requestAnimationFrame(step)}function stop(){paused=true;if(raf)cancelAnimationFrame(raf);raf=null}var hoverLock=0;c.addEventListener('mouseenter',function(){var now=Date.now();if(now-hoverLock<100)return;stop()});c.addEventListener('mouseleave',function(){hoverLock=Date.now();paused=false;resume()});var userLock=0;c.addEventListener('wheel',function(e){e.preventDefault();c.scrollLeft+=e.deltaY;var maxS=c.scrollWidth-c.clientWidth;if(c.scrollLeft>maxS)c.scrollLeft=maxS;if(c.scrollLeft<0)c.scrollLeft=0;var now=Date.now();if(now-userLock<500)return;userLock=now;stop();setTimeout(resume,1500)},{passive:false});var ts;c.addEventListener('touchstart',function(e){ts=e.touches[0].clientX;stop()},{passive:true});c.addEventListener('touchend',function(){ts=null;setTimeout(function(){paused=false;resume()},2000)},{passive:true});c.addEventListener('touchmove',function(e){if(!ts)return;var dx=ts-e.touches[0].clientX;if(Math.abs(dx)>5)stop()},{passive:true});resume()}},100)},[]);
              return (<></>);
            }
          

      const Page = (_props: { system: any; }) => {
return <Body
id={"top"}
className={`w-body`}>
<Box
className={`w-box`}>
<Slot>
<Fragment_1>
<HtmlEmbed
code={"<style>\n    /* So we don't need to add a token to every paragraph to remove margin. */\n    p {\n        margin: 0;\n    }\n\n    * {\n        /* Make links scroll to their sections smoothly. */\n        scroll-behavior: smooth;\n    }\n\n    /* Nav Trigger show active when submenu is open. */\n    nav button[data-state=\"open\"] {\n        --navigation-menu-trigger-icon-transform: 180deg;\n        color: var(--foreground-muted);\n    }\n</style>"}
className={`w-html-embed`} />
<HtmlEmbed
code={"<style>\n:root {\n  --ani-duration: var(--duration-default, .2s);\n  --ani-delay: 0s;\n  --ani-slide-offset: 20%;\n  --ani-zoom-in-scale: 1;\n  --ani-zoom-out-scale: .85;\n  --ani-flip-rotate: 30deg;\n  --ani-easing: var(--easing-default, ease);\n  --ani-fill-mode: forwards;\n}\n[data-ani]:not([data-ani-children]),[data-ani-children]:not([data-ani-progress])>*{animation-duration:var(--ani-duration);animation-delay:var(--ani-delay);animation-timing-function:var(--ani-easing);animation-fill-mode:var(--ani-fill-mode);opacity:0}[data-ani-progress]:not([data-ani-children]),[data-ani-children]:not([data-ani])>*{transition-property:opacity,transform;transition-duration:var(--ani-duration);transition-timing-function:var(--ani-easing);opacity:0}\n@keyframes fadeIn{from{opacity:0}\nto{opacity:1}}\n@keyframes fadeOut{from{opacity:1}\nto{opacity:0}}[data-ani-children][data-ani='fade']>.in,[data-ani='fade']:where(.in:not([data-state]),[data-state$='open'],[data-state='active']){animation-name:fadeIn}[data-ani-children][data-ani='fade']>.out,[data-ani='fade']:where(.out:not([data-state]),[data-state='closed'],[data-state='inactive']){animation-name:fadeOut}\n@keyframes slideIn{from{opacity:0;translate:var(--ani-slide-transform)}\nto{opacity:1;translate:none}}\n@keyframes slideOut{from{opacity:1;translate:none}\nto{opacity:0;translate:var(--ani-slide-transform)}}[data-ani-children][data-ani|='slide']>.in,[data-ani|='slide']:where(.in:not([data-state]),[data-state$='open'],[data-state='active']){animation-name:slideIn}[data-ani-children][data-ani|='slide']>.out,[data-ani|='slide']:where(.out:not([data-state]),[data-state='closed'],[data-state='inactive']){animation-name:slideOut}[data-ani='slide-up']{--ani-slide-transform:0 var(--ani-slide-offset)}[data-ani='slide-down']{--ani-slide-transform:0 calc(-1*var(--ani-slide-offset))}[data-ani='slide-left']{--ani-slide-transform:var(--ani-slide-offset)}[data-ani='slide-right']{--ani-slide-transform:calc(-1*var(--ani-slide-offset))}\n@keyframes zoomIn{from{opacity:0;scale:var(--ani-zoom-out-scale)}\nto{opacity:1;scale:1}}\n@keyframes zoomOut{from{opacity:1;scale:1}\nto{opacity:0;scale:var(--ani-zoom-in-scale)}}[data-ani-children][data-ani='zoom']>.in,[data-ani|='zoom']:where(.in:not([data-state]),[data-state$='open'],[data-state='active']){animation-name:zoomIn}[data-ani-children][data-ani='zoom']>.out,[data-ani|='zoom']:where(.out:not([data-state]),[data-state='closed'],[data-state='inactive']){animation-name:zoomOut}[data-ani-children][data-ani-progress='zoom']>*,[data-ani-progress='zoom']:not([data-ani-children]){transform:scale(var(--ani-zoom-out-scale))}\n@keyframes flipInY{from{rotate:y var(--ani-flip-rotate);perspective:2000px;opacity:0}\nto{rotate:y 0;opacity:1}}\n@keyframes flipOutY{from{rotate:y 0;opacity:1}\nto{perspective:2000px;rotate:y var(--ani-flip-rotate);opacity:0}}\n@keyframes flipInX{from{perspective:2000px;rotate:x var(--ani-flip-rotate);opacity:0}\nto{rotate:x 0;opacity:1}}\n@keyframes flipOutX{from{rotate:x 0;opacity:1}\nto{perspective:2000px;rotate:x var(--ani-flip-rotate);opacity:0}}[data-ani-children][data-ani='flip-y']>.in,[data-ani='flip-y']:where(.in:not([data-state]),[data-state$='open'],[data-state='active']){animation-name:flipInY}[data-ani-children][data-ani='flip-x']>.in,[data-ani='flip-x']:where(.in:not([data-state]),[data-state$='open'],[data-state='active']){animation-name:flipInX}[data-ani-children][data-ani='flip-y']>.out,[data-ani='flip-y']:where(.out:not([data-state]),[data-state='closed'],[data-state='inactive']){animation-name:flipOutY}[data-ani-children][data-ani='flip-x']>.out,[data-ani='flip-x']:where(.out:not([data-state]),[data-state='closed'],[data-state='inactive']){animation-name:flipOutX}\n@keyframes expandDown{from{height:0}\nto{height:var(--newHeight)}}\n@keyframes expandUp{from{height:var(--newHeight)}\nto{height:0}}[data-ani='expand'],[data-ani='expand'][data-state='open'],[data-ani='expand'].in{--newHeight:var(--custom-height,var(--radix-accordion-content-height,var(--radix-collapsible-content-height,100%)));overflow:hidden;opacity:1}[data-ani-children][data-ani='expand']>.in,[data-ani='expand']:where(.in:not([data-state]),[data-state$='open'],[data-state='active']){animation:expandDown var(--ani-duration)var(--ani-easing)}[data-ani-children][data-ani='expand']>.out,[data-ani='expand']:where(.out:not([data-state]),[data-state='closed'],[data-state='inactive']){animation:expandUp var(--ani-duration)var(--ani-easing)}\n@media(prefers-reduced-motion:reduce){[data-ani]:not([data-ani-children]),[data-ani-progress]:not([data-ani-children]),[data-ani-children]>*{opacity:1;transform:none;animation:none;rotate:none;scale:none;translate:none}}\n</style>"}
className={`w-html-embed`} />
<HtmlEmbed
code={"<style>\n/* ========== COOKIE TERMINAL CAROUSEL ========== */\nbody{overflow-x:hidden}\n.cookie-carousel-wrap{width:100%;position:relative;z-index:2}\n.cookie-carousel{display:flex;gap:16px;overflow-x:auto;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;padding:24px 16px;scrollbar-width:none;-ms-overflow-style:none}\n.cookie-carousel::-webkit-scrollbar{display:none}\n.cookie-card{flex:0 0 240px;background:linear-gradient(145deg,#0f0f0f 0%,#1a1a1a 100%);border-radius:16px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;transition:transform .3s ease,box-shadow .3s ease;position:relative;min-height:160px;box-shadow:0 0 0 1px rgba(221,255,0,0.08),0 0 20px rgba(221,255,0,0.05),inset 0 0 20px rgba(221,255,0,0.03);cursor:pointer;text-decoration:none;color:inherit}\n.cookie-card:hover{transform:translateY(-4px);box-shadow:0 0 0 1px rgba(221,255,0,0.25),0 8px 32px rgba(221,255,0,0.1),0 0 30px rgba(221,255,0,0.06)}\n.cookie-card-top{display:flex;align-items:center;gap:10px}\n.cookie-emoji{font-size:28px;line-height:1}\n.cookie-id{font-family:'Courier New',monospace;font-size:14px;font-weight:700;color:#DDFF00;letter-spacing:.5px}\n.cookie-code{font-family:'Courier New',monospace;font-size:12px;color:rgba(255,255,255,0.5);letter-spacing:.3px;margin-top:8px;word-break:break-all}\n.cookie-badge{position:absolute;bottom:12px;right:16px;font-size:10px;font-weight:600;padding:3px 10px;border-radius:6px;letter-spacing:.5px}\n.cookie-badge.enabled{background:rgba(221,255,0,0.12);color:#DDFF00;border:1px solid rgba(221,255,0,0.25)}\n.cookie-badge.disabled{background:rgba(255,255,255,0.05);color:rgba(255,255,255,0.3);border:1px solid rgba(255,255,255,0.08)}\n@media(max-width:600px){.cookie-card{flex:0 0 200px;min-height:140px;padding:16px}.cookie-carousel{padding:16px 8px;gap:12px}.cookie-emoji{font-size:24px}.cookie-id{font-size:12px}.cookie-code{font-size:11px}}\n</style>"}
className={`w-html-embed`} />
<Box
tag={"header"}
id={""}
className={`w-box c1357293 c9jnjeu czr2pxy c155uc7w cry9bxc c1lfjoq7 c1qyy4dh c1wt8a7g c1s46o9r cdczzub c1fd0kk1 c11gzs80 cjqo3r0 c1a5jpyh c3xzas1 c1n6cdq4 c1fozmku c1mpedrw c1rstvfo c1nd8hlk`}>
<Box
className={`w-box cry9bxc c1lxiyww ct02u4h c1s46o9r cdczzub c12n5uks csb0ifw cg5j03k c8od1c4 ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cjucu4u c13xb0l c1rfuzhf cd4a99d c150vpwe c22g687 cavd3zn c1qyy4dh codg43x cax3zcx c1axwber c16a1k66 c1ksohct c1482uel c1nd8hlk`}>
<Box
tag={"nav"}
aria-label={"main"}
className={`w-box cry9bxc c1qyy4dh ct02u4h c1fhkm63 clv8gve cc3dq2t`}>
<NavigationMenu
className={`w-navigation-menu czr2pxy`}>
<NavigationMenuList
className={`w-menu-list cry9bxc c1fhkm63 cqeb86t c1admj5d c34dwh1 c1qyy4dh ct02u4h c1fo9lv5 c138vb52 cl8xzcs c1y6imu0 cl4bapb c1ne1wu1 c1cn3fw9 c13qqaub c10zkoym ct8c5y2`}>
<NavigationMenuItem
data-ws-index="0"
className={`w-menu-item`}>
<Link
href={"/#top"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"Idea"}
</Link>
</NavigationMenuItem>
<NavigationMenuItem
data-ws-index="1"
className={`w-menu-item`}>
<Link
href={"/#benefits"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"Privacy"}
</Link>
</NavigationMenuItem>
<NavigationMenuItem
data-ws-index="2"
className={`w-menu-item`}>
<Link
href={"/#test"}
target={"_top"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"Step"}
</Link>
</NavigationMenuItem>
<NavigationMenuItem
data-ws-index="3"
className={`w-menu-item`}>
<Link
href={"/#faq"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"FAQ"}
</Link>
</NavigationMenuItem>
</NavigationMenuList>
</NavigationMenu>
</Box>
<Box
className={`w-box cc3dq2t`}>
<Link
href={"/world-map"}
className={`w-link c1hgnxz0 c12n5uks csb0ifw cg5j03k c8od1c4 c135vpv5 csru8nn c1qyy4dh ct02u4h c1md20bl c1e892th c1qom380 c13tm33h czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cnqbj7z cz4drm4 cy1haag c1gfdtf0 caafw5v c1ph6sgd c1s4ttse cj3c47m cfw5mh8 c1apclts cqzihcd cax3zcx c1t5a35i cl60rel czukzo6 c55gr8u cra5x9r cm64msb cop99s`}>
{"Explore"}
</Link>
</Box>
<Box
className={`w-box cwvpjlf cf4s3xc`}>
<Dialog>
<DialogTrigger>
<Button
aria-label={"Open mobile menu"}
type={"button"}
className={`w-button c1hgnxz0 c12n5uks csb0ifw cg5j03k c8od1c4 c135vpv5 csru8nn c1qyy4dh ct02u4h c1md20bl c1e892th c1qom380 c13tm33h czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cnqbj7z cz4drm4 cy1haag c3pidkv clx2mg7 c1ph6sgd c1s4ttse cj3c47m cfw5mh8 c1apclts cqzihcd c82q2z c1t5a35i cl60rel czukzo6 c55gr8u cra5x9r cm64msb c117up93 cxwdf9p c175hnfo`}>
<HtmlEmbed
code={"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 22 22\" fill=\"currentColor\" width=\"100%\" height=\"100%\" style=\"display: block;\"><path fill-rule=\"evenodd\" d=\"M2 5.998a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Zm0 5.5a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Zm0 5.5a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z\" clip-rule=\"evenodd\"/></svg>"}
className={`w-html-embed`} />
</Button>
</DialogTrigger>
<DialogOverlay
data-ani={"fade"}
className={`w-dialog-overlay c1lfjoq7 c1n4ph0l c12ysg9e c12suyxz cfk9cie c1o373d6 c1eb27oh c1dnch4g cnbxdw5 cx6c9kw c174sw29 c10h2p1m`}>
<DialogContent
className={`w-dialog-content c1fhkm63 cx6c9kw c1iijqc7 colc7hu c174sw29 cmaksb1 c1i9o1yp coam49y`}>
<Box
className={`w-box cx6c9kw c1nd8hlk c1rstvfo cwnt1nz`}>
<Slot>
</Slot>
<DialogClose
aria-label={"Close mobile menu"}
id={"sheetCloseButton"}
className={`w-close-button c1hgnxz0 c12n5uks csb0ifw cg5j03k c8od1c4 c135vpv5 csru8nn c1qyy4dh ct02u4h c1md20bl c1e892th c1qom380 c13tm33h czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cnqbj7z cz4drm4 cy1haag c3pidkv clx2mg7 c1ph6sgd c1s4ttse cj3c47m cfw5mh8 c1apclts cqzihcd c82q2z c1t5a35i cl60rel czukzo6 c55gr8u cra5x9r cm64msb c117up93 cxwdf9p c175hnfo`}>
<HtmlEmbed
code={"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"currentColor\" width=\"100%\" height=\"100%\" style=\"display: block;\"><path fill-rule=\"evenodd\" d=\"M13.566 2.434a.8.8 0 0 1 0 1.132L9.13 8l4.435 4.434a.8.8 0 0 1-1.132 1.132L8 9.13l-4.434 4.435a.8.8 0 0 1-1.132-1.132L6.87 8 2.434 3.566a.8.8 0 0 1 1.132-1.132L8 6.87l4.434-4.435a.8.8 0 0 1 1.132 0Z\" clip-rule=\"evenodd\"/></svg>"}
className={`w-html-embed`} />
</DialogClose>
</Box>
<Box
tag={"nav"}
aria-label={"Main mobile"}
className={`w-box cx6c9kw c1rstvfo c1bulmrh c2ogfof c174sw29`}>
<Link
href={"/#benefits"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"Benefits"}
</Link>
<Link
href={"/#test"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"About"}
</Link>
<Link
href={"/"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"Testimonials"}
</Link>
<Link
href={"/#faq"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"FAQ"}
</Link>
</Box>
<Box
className={`w-box c891fy0`}>
<Link
href={"/world-map"}
className={`w-link c1hgnxz0 c12n5uks csb0ifw cg5j03k c8od1c4 c135vpv5 csru8nn c1qyy4dh ct02u4h c1md20bl c1e892th c1qom380 c13tm33h czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cnqbj7z cz4drm4 cy1haag c1gfdtf0 caafw5v c1ph6sgd c1s4ttse cj3c47m cfw5mh8 c1apclts cqzihcd cax3zcx c1t5a35i cl60rel czukzo6 c55gr8u cra5x9r cm64msb cop99s`}>
{"Take the first step"}
</Link>
</Box>
<HtmlEmbed
code={"<script type=\"module\">\nconst closeButton = document.getElementById('sheetCloseButton');\nconst samePageLinks = document.querySelectorAll('[data-state=\"open\"] [aria-current=\"page\"]');\nif (closeButton && samePageLinks.length > 0) {\n  samePageLinks.forEach(link => {\n    link.addEventListener('click', function () {\n      setTimeout(() => {\n        closeButton.click();\n        // After closing the sheet, wait for a short duration to avoid reflow issues.\n      }, 25);\n    });\n  });\n}\n</script>"}
executeScriptOnCanvas={true}
className={`w-html-embed`} />
</DialogContent>
</DialogOverlay>
</Dialog>
</Box>
</Box>
</Box>
</Fragment_1>
</Slot>
<Box
tag={"main"}
className={`w-box`}>
<Box
tag={"section"}
className={`w-box cjlljn7 c1mzb2kd c1uaptg7 c1cozyp5 crv1a4t cbrrmm8 cuo9dm5 c5egcmi cdtylqg chmjof8 cxz9xjl`}>
<Box
className={`w-box c1357293 c9jnjeu czr2pxy c155uc7w cry9bxc c1lfjoq7 c1qyy4dh ct02u4h c1s46o9r cdczzub c1fd0kk1 c11gzs80 cavd3zn`}>
<Box
className={`w-box cry9bxc c1lfjoq7 ct8c5y2 c10zkoym c1qyy4dh c1wt8a7g`}>
<Box
className={`w-box c13b531o c1my01bv c1a8d7ts c122t6uk c13xb0l c12n5uks csb0ifw cg5j03k c8od1c4 cry9bxc c1qyy4dh ct02u4h cn6056e c1117wcl c135vpv5 cpp0nin c1cb3y4c c1qom380 c1hj7l1r`}>
<Text
className={`w-text`}>
{"#1 Fortune Cookies Project"}
</Text>
</Box>
<Heading
tag={"h1"}
className={`w-heading c11nr3ex c11dowh9 c32myit cwrra4i cizucda c1nft1su c1qom380 c1357293 c9jnjeu cksqta0`}>
{"​We are the world."}
</Heading>
<Paragraph
className={`w-paragraph c16xpvrq c1qom380 cz5g8eb c1357293 c9jnjeu czt9u4x`}>
{"I've woven a dream."}
{""}
<br />
{""}
{"one day, countless fortune cookies will be passed around the world."}
</Paragraph>
</Box>
<Box
className={`w-box cry9bxc c1lfjoq7 c10zkoym ct8c5y2`}>
<Box
className={`w-box c1qyy4dh ct02u4h cry9bxc c1lfjoq7 cn6056e c1117wcl`}>
<Link
className={`w-link c1hgnxz0 c12n5uks csb0ifw cg5j03k c8od1c4 c135vpv5 csru8nn c1qyy4dh ct02u4h c1md20bl c1e892th c1qom380 c1jq23ex czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cnqbj7z cz4drm4 cy1haag ci5f5wh clx2mg7 c1ph6sgd c1s4ttse cj3c47m cfw5mh8 c1apclts cqzihcd c82q2z c1t5a35i cl60rel czukzo6 c55gr8u cra5x9r cm64msb`}>
<HtmlEmbed
code={"<svg width=\"100%\" height=\"100%\" viewBox=\"0 0 21 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M5.66126 9.49709L10.66 2.75989C11.0509 2.23298 11.7838 2.56093 11.7838 3.2628V8.47742C11.7838 8.89792 12.0711 9.23875 12.4256 9.23875H14.8569C15.4092 9.23875 15.7036 10.0112 15.3388 10.5029L10.34 17.2401C9.94908 17.767 9.21625 17.4391 9.21625 16.7372V11.5226C9.21625 11.1021 8.92892 10.7613 8.57443 10.7613H6.14311C5.59079 10.7613 5.29638 9.98884 5.66126 9.49709Z\" stroke=\"#171717\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n</svg>\n"}
className={`w-html-embed csru8nn ch2prsz cg4iiql c1qyy4dh ct02u4h`} />
<Text
tag={"span"}
className={`w-text`}>
{"Explore the Global Drift"}
</Text>
</Link>
<Text
className={`w-text`}>
{"Zero registration. 100% anonymous."}
</Text>
</Box>
</Box>
</Box>
</Box>
<HtmlEmbed
code={"<div class=\"cookie-carousel-wrap\">\n<div class=\"cookie-carousel\" data-carousel>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">001</span></div><div class=\"cookie-code\">WHISPER</div><span class=\"cookie-badge enabled\">Enabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">002</span></div><div class=\"cookie-code\">PROMISE</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">003</span></div><div class=\"cookie-code\">WONDER</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">004</span></div><div class=\"cookie-code\">REUNION</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">005</span></div><div class=\"cookie-code\">BLESSING</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">006</span></div><div class=\"cookie-code\">KINDNESS</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">007</span></div><div class=\"cookie-code\">WARMTH</div><span class=\"cookie-badge enabled\">Enabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">008</span></div><div class=\"cookie-code\">COMFORT</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">009</span></div><div class=\"cookie-code\">GRATITUDE</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">010</span></div><div class=\"cookie-code\">COURAGE</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">011</span></div><div class=\"cookie-code\">HOPE</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">012</span></div><div class=\"cookie-code\">TRUST</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">013</span></div><div class=\"cookie-code\">HARMONY</div><span class=\"cookie-badge enabled\">Enabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">014</span></div><div class=\"cookie-code\">DELIGHT</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">015</span></div><div class=\"cookie-code\">SERENITY</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">016</span></div><div class=\"cookie-code\">TREASURE</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">017</span></div><div class=\"cookie-code\">MIRACLE</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">018</span></div><div class=\"cookie-code\">DESTINY</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">019</span></div><div class=\"cookie-code\">FREEDOM</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n<a href=\"/world-map\" class=\"cookie-card\"><div class=\"cookie-card-top\"><span class=\"cookie-emoji\">🍪</span><span class=\"cookie-id\">020</span></div><div class=\"cookie-code\">BALANCE</div><span class=\"cookie-badge disabled\">Disabled</span></a>\n</div>\n</div>\n<script>\n(function(){var c=document.querySelector('[data-carousel]');if(!c)return;var auto;function p(){auto=setInterval(function(){c.scrollLeft+=1.5;if(c.scrollLeft+c.clientWidth>=c.scrollWidth-2){c.scrollLeft=0}},30)}function r(){clearInterval(auto)}c.addEventListener('wheel',function(e){e.preventDefault();c.scrollLeft+=e.deltaY;r()},{passive:false});c.addEventListener('mouseenter',r);c.addEventListener('mouseleave',p);var ts;c.addEventListener('touchstart',function(e){ts=e.touches[0].clientX;r()},{passive:true});c.addEventListener('touchend',function(){ts=null;setTimeout(p,3000)},{passive:true});c.addEventListener('touchmove',function(e){if(!ts)return;var dx=ts-e.touches[0].clientX;if(Math.abs(dx)>5)r()},{passive:true});p()})()\n<\/script>"}
className={`w-html-embed`} />
<Box
tag={"section"}
id={"benefits"}
className={`w-box cna0hdz c1mzb2kd c1uaptg7 c1cozyp5 crv1a4t cbrrmm8 cuo9dm5 c5egcmi cxz9xjl`}>
<Box
className={`w-box c1357293 c9jnjeu czr2pxy c155uc7w cry9bxc c1lfjoq7 c1778y6x c1wt8a7g c1s46o9r cdczzub c1fd0kk1 c11gzs80`}>
<Box
className={`w-box cry9bxc c1lfjoq7 ct8c5y2 c10zkoym c1qyy4dh c1wt8a7g`}>
<Box
className={`w-box c13b531o c1my01bv c1a8d7ts c122t6uk c13xb0l c12n5uks csb0ifw cg5j03k c8od1c4 cry9bxc c1qyy4dh ct02u4h cn6056e c1117wcl c135vpv5 cpp0nin c1cb3y4c c1qom380`}>
<Text
className={`w-text`}>
{"#2 Your Privacy First"}
</Text>
</Box>
<Heading
tag={"h2"}
className={`w-heading c1dxq9cf c11dowh9 c32myit cwrra4i c12y6bqh c74kosi c1qom380 c1357293 c9jnjeu c1dhz37v`}>
{"How We Protect Your Footprints"}
</Heading>
<Paragraph
className={`w-paragraph c16xpvrq c1qom380 c62q3t9 c1357293 c9jnjeu czt9u4x`}>
{"Your journey on our matrix map is completely private, safe, and traceless."}
</Paragraph>
</Box>
<Box
className={`w-box copqmak c10zkoym ct8c5y2 cejtdrx co2qwzx c1vrexag cx6c9kw c174sw29`}>
<Box
className={`w-box cry9bxc c1lfjoq7 c1wt8a7g c1z0l37u c1ml0hr7 cgl7u82 crlid6h caoqbwa c1aguln ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cjucu4u c13xb0l c1rfuzhf cd4a99d cdtylqg chmjof8 codg43x cax3zcx c1axwber`}>
<Box
className={`w-box c1ns98mi c1vwb4m1 c18f4fh9 c1wn9gbn ckhl5v6 cry9bxc c1qyy4dh ct02u4h c14sxfy0`}>
<Image src={"/assets/nfc.svg"} width={110} height={110} alt={"NFC tap"} className={`w-image`} style={{filter: "drop-shadow(0 0 12px rgba(221,255,0,0.35))"}} />
</Box>
<Box
className={`w-box cry9bxc c1lfjoq7 c16xs6ny c1wt8a7g c1z0l37u c1ml0hr7 cmepw80 ccry0es cl1ou15`}>
<Heading
tag={"h3"}
className={`w-heading cuoke4w c11dowh9 c32myit cwrra4i c12y6bqh c12sm2j2`}>
{"Genuine NFC Tap Only"}
</Heading>
<Paragraph
className={`w-paragraph`}>
{"You can only access this page by physically tapping the cookie—copied links will not work. "}
</Paragraph>
</Box>
</Box>
<Box
className={`w-box cry9bxc c1lfjoq7 c1wt8a7g c1z0l37u c1ml0hr7 cgl7u82 crlid6h caoqbwa c1aguln ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cjucu4u c13xb0l c1rfuzhf cd4a99d cdtylqg chmjof8 codg43x cax3zcx c1axwber`}>
<Box
className={`w-box c1ns98mi c1vwb4m1 c18f4fh9 c1wn9gbn ckhl5v6 cry9bxc c1qyy4dh ct02u4h c14sxfy0`}>
<Image src={"/assets/cancel-arrive.svg"} width={130} height={130} alt={"No GPS"} className={`w-image`} style={{filter: "drop-shadow(0 0 12px rgba(221,255,0,0.35))"}} />
</Box>
<Box
className={`w-box cry9bxc c1lfjoq7 c16xs6ny c1wt8a7g c1z0l37u c1ml0hr7 cmepw80 ccry0es cl1ou15`}>
<Heading
tag={"h3"}
className={`w-heading cuoke4w c11dowh9 c32myit cwrra4i c12y6bqh cuj80l1 c12sm2j2`}>
{"No GPS Tracking"}
</Heading>
<Paragraph
className={`w-paragraph`}>
{"We never track your precise GPS; we only use server IP to display your city on the map."}
</Paragraph>
</Box>
</Box>
<Box
className={`w-box cry9bxc c1lfjoq7 c1wt8a7g c1z0l37u c1ml0hr7 cgl7u82 crlid6h caoqbwa c1aguln ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cjucu4u c13xb0l c1rfuzhf cd4a99d cdtylqg chmjof8 codg43x cax3zcx c1axwber`}>
<Box
className={`w-box c1ns98mi c1vwb4m1 c18f4fh9 c1wn9gbn ckhl5v6 cry9bxc c1qyy4dh ct02u4h c14sxfy0`}>
<Image src={"/assets/Anonymous-2.svg"} width={130} height={130} alt={"Anonymous"} className={`w-image`} style={{filter: "drop-shadow(0 0 12px rgba(221,255,0,0.35))"}} />
</Box>
<Box
className={`w-box cry9bxc c1lfjoq7 c16xs6ny c1wt8a7g c1z0l37u c1ml0hr7 cmepw80 ccry0es cl1ou15`}>
<Heading
tag={"h3"}
className={`w-heading cuoke4w c11dowh9 c32myit cwrra4i c12y6bqh c12sm2j2`}>
{"Anonymous Journey"}
</Heading>
<Paragraph
className={`w-paragraph`}>
{"We only save the cookie ID, time, and mood—no personal data or accounts collected."}
</Paragraph>
</Box>
</Box>
</Box>
</Box>
</Box>
<Box
tag={"section"}
id={"test"}
className={`w-box cna0hdz c1mzb2kd c1uaptg7 c1cozyp5 crv1a4t cbrrmm8 cuo9dm5 c5egcmi cxz9xjl`}>
<Box
className={`w-box c1357293 c9jnjeu czr2pxy c155uc7w cry9bxc c1lfjoq7 c1778y6x c1wt8a7g c1s46o9r cdczzub c1fd0kk1 c11gzs80`}>
<Box
className={`w-box cry9bxc c1lfjoq7 ct8c5y2 c10zkoym c1qyy4dh c1wt8a7g`}>
<Box
className={`w-box c13b531o c1my01bv c1a8d7ts c122t6uk c13xb0l c12n5uks csb0ifw cg5j03k c8od1c4 cry9bxc c1qyy4dh ct02u4h cn6056e c1117wcl c135vpv5 cpp0nin c1cb3y4c c1qom380`}>
<Text
className={`w-text`}>
{"#3 Get Started in Minutes"}
</Text>
</Box>
<Heading
tag={"h2"}
className={`w-heading c1dxq9cf c11dowh9 c32myit cwrra4i c12y6bqh c74kosi c1qom380 c1357293 c9jnjeu c1dhz37v`}>
{"How the Fortune Cookies Drift"}
</Heading>
<Paragraph
className={`w-paragraph c16xpvrq c1qom380 c62q3t9 c1357293 c9jnjeu czt9u4x cuseo3b`}>
{"Anonymous cookies of touch, "}<br/>{"connecting travelers worldwide."}
</Paragraph>
</Box>
<Box
tag={"div"}
className={`w-box copqmak c1s46o9r ct8c5y2 cevxs5e co2qwzx c1qyy4dh ckowic5 cx6c9kw c174sw29 c1i9o1yp cmaksb1`}>
<Box
className={`w-box cry9bxc c1lfjoq7 c1wt8a7g c1z0l37u c1ml0hr7 cgl7u82 crlid6h caoqbwa c1aguln ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cjucu4u c13xb0l c1rfuzhf cd4a99d cdtylqg chmjof8 codg43x c1cf1dh7 c1axwber`}>
<Box
className={`w-box c1ns98mi c1vwb4m1 c18f4fh9 c1wn9gbn ckhl5v6 cry9bxc c1qyy4dh ct02u4h c14sxfy0`}>
<Image
src={"/assets/step1-tap-unlock.svg"}
width={532}
height={308}
alt={"3 steps"}
className={`w-image c1on8ohe c3qzgd0 c1sq0zem ch4lyeb`} />
</Box>
</Box>
<Box
className={`w-box cry9bxc c1lfjoq7 c10zkoym ct8c5y2 c16xs6ny c1wt8a7g`}>
<Box
className={`w-box c13b531o c1my01bv c1a8d7ts c122t6uk c13xb0l c12n5uks csb0ifw cg5j03k c8od1c4 cry9bxc c1qyy4dh ct02u4h cn6056e c1117wcl c135vpv5 cpp0nin c1cb3y4c c1qom380`}>
<Text
className={`w-text`}>
{"Step 1"}
</Text>
</Box>
<Heading
tag={"h3"}
className={`w-heading cuoke4w c11dowh9 c32myit cwrra4i c12y6bqh`}>
{"Find & Tap"}
</Heading>
<Paragraph
className={`w-paragraph`}>
{"Received a cookie from a mysterious traveler or a drifting friend? Turn on your phone's NFC and tap it to unlock its story."}
</Paragraph>
</Box>
</Box>
<Box
tag={"div"}
className={`w-box copqmak c1s46o9r ct8c5y2 cevxs5e co2qwzx c1qyy4dh ckowic5 cx6c9kw c13vvg1g c1i9o1yp cmaksb1`}>
<Box
className={`w-box cry9bxc c1lfjoq7 c10zkoym ct8c5y2 c16xs6ny c1wt8a7g`}>
<Box
className={`w-box c13b531o c1my01bv c1a8d7ts c122t6uk c13xb0l c12n5uks csb0ifw cg5j03k c8od1c4 cry9bxc c1qyy4dh ct02u4h cn6056e c1117wcl c135vpv5 cpp0nin c1cb3y4c c1qom380`}>
<Text
className={`w-text`}>
{"Step 2"}
</Text>
</Box>
<Heading
tag={"h3"}
className={`w-heading cuoke4w c11dowh9 c32myit cwrra4i c12y6bqh`}>
{"Reveal & Choose"}
</Heading>
<Paragraph
className={`w-paragraph`}>
{"See what name your cookie carries, choose the preset option that best fits your current vibe, and log this moment."}
</Paragraph>
</Box>
<Box
className={`w-box cry9bxc c1lfjoq7 c1wt8a7g c1z0l37u c1ml0hr7 cgl7u82 crlid6h caoqbwa c1aguln ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cjucu4u c13xb0l c1rfuzhf cd4a99d cdtylqg chmjof8 codg43x c1cf1dh7 c1axwber`}>
<Box
className={`w-box c1ns98mi c1vwb4m1 c18f4fh9 c1wn9gbn ckhl5v6 cry9bxc c1qyy4dh ct02u4h c14sxfy0`}>
<Image
src={"/assets/手机操作.svg"}
width={340}
height={340}
alt={"last puzzle piece going in"}
className={`w-image c19l216t`} style={{filter: "drop-shadow(0 0 12px rgba(221,255,0,0.35))"}} />
</Box>
</Box>
</Box>
<Box
tag={"div"}
className={`w-box copqmak c1s46o9r ct8c5y2 cevxs5e co2qwzx c1qyy4dh ckowic5 cx6c9kw c174sw29 c1i9o1yp cmaksb1`}>
<Box
className={`w-box cry9bxc c1lfjoq7 c1wt8a7g c1z0l37u c1ml0hr7 cgl7u82 crlid6h caoqbwa c1aguln ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cjucu4u c13xb0l c1rfuzhf cd4a99d cdtylqg chmjof8 codg43x c1cf1dh7 c1axwber`}>
<Box
className={`w-box c1ns98mi c1vwb4m1 c18f4fh9 c1wn9gbn ckhl5v6 cry9bxc c1qyy4dh ct02u4h c14sxfy0`}>
<Image
src={"/assets/world-map-migration-v3.svg"}
width={480}
height={316}
alt={"world map migration"}
className={`w-image c19l216t`} style={{filter: "drop-shadow(0 0 12px rgba(221,255,0,0.35))"}} />
</Box>
</Box>
<Box
className={`w-box cry9bxc c1lfjoq7 c10zkoym ct8c5y2 c16xs6ny c1wt8a7g`}>
<Box
className={`w-box c13b531o c1my01bv c1a8d7ts c122t6uk c13xb0l c12n5uks csb0ifw cg5j03k c8od1c4 cry9bxc c1qyy4dh ct02u4h cn6056e c1117wcl c135vpv5 cpp0nin c1cb3y4c c1qom380`}>
<Text
className={`w-text`}>
{"Step 3"}
</Text>
</Box>
<Heading
tag={"h3"}
className={`w-heading cuoke4w c11dowh9 c32myit cwrra4i c12y6bqh`}>
{"Drift & Pass"}
</Heading>
<Paragraph
className={`w-paragraph`}>
{"See where your cookie drifts on the global map, then pass it to the next traveler to keep the journey alive"}
</Paragraph>
</Box>
</Box>
</Box>
</Box>
<Box
tag={"section"}
id={"faq"}
className={`w-box cna0hdz c1mzb2kd c1uaptg7 c1cozyp5 crv1a4t cbrrmm8 cuo9dm5 c5egcmi cxz9xjl`}>
<Box
className={`w-box c1357293 c9jnjeu czr2pxy c155uc7w cry9bxc c1lfjoq7 c1778y6x c1wt8a7g c1s46o9r cdczzub c1fd0kk1 c11gzs80`}>
<Box
className={`w-box cry9bxc c1lfjoq7 ct8c5y2 c10zkoym c1qyy4dh c1wt8a7g`}>
<Box
className={`w-box c13b531o c1my01bv c1a8d7ts c122t6uk c13xb0l c12n5uks csb0ifw cg5j03k c8od1c4 cry9bxc c1qyy4dh ct02u4h cn6056e c1117wcl c135vpv5 cpp0nin c1cb3y4c c1qom380`}>
<Text
className={`w-text`}>
{"Curious? We Have Answers"}
</Text>
</Box>
<Heading
tag={"h2"}
className={`w-heading c1dxq9cf c11dowh9 c32myit cwrra4i c12y6bqh c74kosi c1qom380 c1357293 c9jnjeu c1dhz37v`}>
{"Frequently Asked "}
<Span
className={`w-text-1 czt9u4x`}>
{"Questions"}
</Span>
</Heading>
<Paragraph
className={`w-paragraph c16xpvrq c1qom380 c62q3t9 c1357293 c9jnjeu czt9u4x`}>
{"Find quick answers about the global fortune cookie journey."}
</Paragraph>
</Box>
<Accordion
collapsible={true}
defaultValue={"0"}
className={`w-accordion cry9bxc c1lfjoq7 c1z0l37u c1ml0hr7 czr2pxy cz5g8eb c9jnjeu c1357293`}>
<AccordionItem
data-ws-index="0"
className={`w-item c12n5uks csb0ifw cg5j03k c8od1c4 ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cnqbj7z c1he8gm6 codg43x c82q2z c1axwber`}>
<p
className={`w-element c9cp95j ckjkq46 c1d7w29t`}>
<b
className={`w-element c1cb3y4c cuj80l1 c1nkzcyu`}>
{"What is this cookie all about?"}
</b>
</p>
<p
className={`w-element cnonmc3`}>
{"It’s a global relay of anonymous encounters. 100 physical cookies are drifting across the globe, carrying unique names and leaving digital trails on our interactive map."}
</p>
</AccordionItem>
<AccordionItem
data-ws-index="1"
className={`w-item c12n5uks csb0ifw cg5j03k c8od1c4 ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cnqbj7z c1he8gm6 codg43x c82q2z c1axwber`}>
<b
className={`w-element c1cb3y4c cuj80l1 c1nkzcyu`}>
{"Is it safe to tap? Will it harm my phone?"}
</b>
<p
className={`w-element cnonmc3`}>
{"Completely safe. Tapping uses standard NFC protocols to open a read-only webpage in a secure sandbox. No apps to install, no tracking codes, and zero digital risk."}
</p>
</AccordionItem>
<AccordionItem
data-ws-index="2"
className={`w-item c12n5uks csb0ifw cg5j03k c8od1c4 ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cnqbj7z c1he8gm6 codg43x c82q2z c1axwber`}>
<b
className={`w-element c1cb3y4c cuj80l1 c1nkzcyu`}>
{"Do you track my private GPS location?"}
</b>
<p
className={`w-element cnonmc3`}>
{"Never. We only use your temporary server IP to light up the city you are currently in on our global map. No personal accounts or exact locations are ever collected."}
</p>
</AccordionItem>
<AccordionItem
data-ws-index="3"
className={`w-item c12n5uks csb0ifw cg5j03k c8od1c4 ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cnqbj7z c1he8gm6 codg43x c82q2z c1axwber`}>
<b
className={`w-element c1cb3y4c cuj80l1 c1nkzcyu`}>
{"What should I do after logging my vibe?"}
</b>
<p
className={`w-element cnonmc3`}>
{"Pass the cookie to the next traveler you meet on your journey! Please don't keep it forever—let the drift continue and watch where it goes next."}
</p>
</AccordionItem>
</Accordion>
</Box>
</Box>
<Box
tag={"section"}
id={"cta"}
className={`w-box cna0hdz c1mzb2kd c1uaptg7 c1cozyp5 crv1a4t cbrrmm8 cuo9dm5 c5egcmi cxz9xjl`}>
<Box
className={`w-box c1357293 c9jnjeu czr2pxy c155uc7w cry9bxc c1lfjoq7 c1778y6x c1wt8a7g c1s46o9r cdczzub c1fd0kk1 c11gzs80`}>
<Box
className={`w-box cry9bxc c1lfjoq7 c1wt8a7g c1z0l37u c1ml0hr7 cgl7u82 crlid6h caoqbwa c1aguln ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cjucu4u c13xb0l c1rfuzhf cd4a99d cdtylqg chmjof8 codg43x c14nqedw c1axwber`}>
<Box
className={`w-box cry9bxc c1lfjoq7 ct8c5y2 c10zkoym c1qyy4dh c1wt8a7g`}>
<Box
className={`w-box c13b531o c1my01bv c1a8d7ts c122t6uk c13xb0l c12n5uks csb0ifw cg5j03k c8od1c4 cry9bxc c1qyy4dh ct02u4h cn6056e c1117wcl c135vpv5 cpp0nin c1cb3y4c c1qom380`}>
<Text
className={`w-text`}>
{"The Drift Awaits"}
</Text>
</Box>
<Heading
tag={"h2"}
className={`w-heading c1dxq9cf c11dowh9 c32myit cwrra4i c12y6bqh c74kosi c1qom380 c1357293 c9jnjeu c1dhz37v`}>
{"Ready to Leave Your Mark on the World?"}
</Heading>
<Paragraph
className={`w-paragraph c16xpvrq c1qom380 c62q3t9 c1357293 c9jnjeu czt9u4x`}>
{"Pick up a cookie, log your mood, and pass the story to a stranger."}
</Paragraph>
</Box>
<Box
className={`w-box c1qyy4dh ct02u4h cry9bxc c1lfjoq7 cn6056e c1117wcl`}>
<Link
className={`w-link c1hgnxz0 c12n5uks csb0ifw cg5j03k c8od1c4 c135vpv5 csru8nn c1qyy4dh ct02u4h c1md20bl c1e892th c1qom380 c1jq23ex czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cnqbj7z cz4drm4 cy1haag ci5f5wh clx2mg7 c1ph6sgd c1s4ttse cj3c47m cfw5mh8 c1apclts cqzihcd c82q2z c1t5a35i cl60rel czukzo6 c55gr8u cra5x9r cm64msb`}>
<HtmlEmbed
code={"<svg width=\"100%\" height=\"100%\" viewBox=\"0 0 21 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M5.66126 9.49709L10.66 2.75989C11.0509 2.23298 11.7838 2.56093 11.7838 3.2628V8.47742C11.7838 8.89792 12.0711 9.23875 12.4256 9.23875H14.8569C15.4092 9.23875 15.7036 10.0112 15.3388 10.5029L10.34 17.2401C9.94908 17.767 9.21625 17.4391 9.21625 16.7372V11.5226C9.21625 11.1021 8.92892 10.7613 8.57443 10.7613H6.14311C5.59079 10.7613 5.29638 9.98884 5.66126 9.49709Z\" stroke=\"#171717\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n</svg>\n"}
className={`w-html-embed csru8nn ch2prsz cg4iiql c1qyy4dh ct02u4h`} />
<Text
tag={"span"}
className={`w-text`}>
{"Get a fortune cookie"}
</Text>
</Link>
<Text
className={`w-text`}>
{"Zero registration. 100% anonymous."}
</Text>
</Box>
</Box>
</Box>
</Box>
</Box>
<Slot>
<Fragment_1>
<Box
tag={"footer"}
className={`w-box cna0hdz c1mzb2kd c1uaptg7 c1cozyp5 crv1a4t cbrrmm8 cuo9dm5 c5egcmi cxz9xjl`}>
<Box
className={`w-box c1357293 c9jnjeu czr2pxy c155uc7w cry9bxc c1lfjoq7 c1778y6x c1wt8a7g c1s46o9r cdczzub c1fd0kk1 c11gzs80`}>
<Box
className={`w-box cry9bxc c1lfjoq7 c1wt8a7g c1z0l37u c1ml0hr7 cgl7u82 crlid6h caoqbwa c1aguln ckb5lut czjsrhv c1di64f2 c1ru090q cujxabw c119suh8 cjucu4u c13xb0l c1rfuzhf cd4a99d cdtylqg chmjof8 codg43x c14nqedw c1axwber`}>
<Box
className={`w-box copqmak c1s46o9r ct8c5y2 cmktzjx co2qwzx c1vrexag cx6c9kw c174sw29 cmaksb1 c1i9o1yp`}>
<Box
className={`w-box cry9bxc c1lfjoq7 c10zkoym ct8c5y2`}>
<Slot>
</Slot>
<Paragraph
className={`w-paragraph`}>
{"Follow us and never miss an update on the cookies' drift and upcoming new projects."}
</Paragraph>
<Box
className={`w-box cry9bxc c1qyy4dh c1wt8a7g c1z0l37u c1ml0hr7`}>
<Link
aria-label={"X"}
className={`w-link chbermr cld4m44 c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p cl60rel czukzo6`}>
<HtmlEmbed
code={"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<g opacity=\"0.4\">\n<path d=\"M20.1562 20.6109C20.0917 20.7286 19.9967 20.8267 19.8813 20.8951C19.7659 20.9636 19.6342 20.9998 19.5 21H15C14.8738 21 14.7496 20.9681 14.639 20.9073C14.5284 20.8465 14.4349 20.7587 14.3672 20.6522L10.5712 14.6869L5.055 20.7544C4.92053 20.8988 4.73454 20.9845 4.53735 20.9927C4.34017 21.0009 4.14769 20.9311 4.00163 20.7984C3.85558 20.6657 3.76773 20.4807 3.75713 20.2836C3.74653 20.0866 3.81403 19.8933 3.945 19.7456L9.73594 13.3706L3.86719 4.15313C3.79491 4.03973 3.75444 3.90898 3.75004 3.77458C3.74563 3.64018 3.77744 3.50707 3.84213 3.38918C3.90683 3.27129 4.00203 3.17296 4.11777 3.10449C4.23351 3.03603 4.36552 2.99993 4.5 3H9C9.12622 3.00004 9.2504 3.03194 9.36102 3.09274C9.47164 3.15353 9.56512 3.24127 9.63281 3.34781L13.4287 9.31312L18.945 3.24562C19.0795 3.10117 19.2655 3.01555 19.4626 3.00731C19.6598 2.99907 19.8523 3.06888 19.9984 3.20161C20.1444 3.33435 20.2323 3.51929 20.2429 3.71636C20.2535 3.91343 20.186 4.10674 20.055 4.25438L14.2641 10.6247L20.1328 19.8478C20.2047 19.9613 20.2448 20.0919 20.2489 20.2262C20.253 20.3604 20.221 20.4933 20.1562 20.6109Z\" fill=\"white\"></path>\n</g>\n</svg>\n"}
className={`w-html-embed`} />
</Link>
<Link
aria-label={"Instagram"}
className={`w-link chbermr cld4m44 c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p cl60rel czukzo6`}>
<HtmlEmbed
code={"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<g opacity=\"0.4\">\n<path d=\"M16.5 2.25H7.5C6.10807 2.25149 4.77358 2.80509 3.78933 3.78933C2.80509 4.77358 2.25149 6.10807 2.25 7.5V16.5C2.25149 17.8919 2.80509 19.2264 3.78933 20.2107C4.77358 21.1949 6.10807 21.7485 7.5 21.75H16.5C17.8919 21.7485 19.2264 21.1949 20.2107 20.2107C21.1949 19.2264 21.7485 17.8919 21.75 16.5V7.5C21.7485 6.10807 21.1949 4.77358 20.2107 3.78933C19.2264 2.80509 17.8919 2.25149 16.5 2.25ZM12 16.5C11.11 16.5 10.24 16.2361 9.49993 15.7416C8.75991 15.2471 8.18314 14.5443 7.84254 13.7221C7.50195 12.8998 7.41283 11.995 7.58647 11.1221C7.7601 10.2492 8.18868 9.44736 8.81802 8.81802C9.44736 8.18868 10.2492 7.7601 11.1221 7.58647C11.995 7.41283 12.8998 7.50195 13.7221 7.84254C14.5443 8.18314 15.2471 8.75991 15.7416 9.49993C16.2361 10.24 16.5 11.11 16.5 12C16.4988 13.1931 16.0243 14.337 15.1806 15.1806C14.337 16.0243 13.1931 16.4988 12 16.5ZM17.625 7.5C17.4025 7.5 17.185 7.43402 17 7.3104C16.815 7.18679 16.6708 7.01109 16.5856 6.80552C16.5005 6.59995 16.4782 6.37375 16.5216 6.15552C16.565 5.93729 16.6722 5.73684 16.8295 5.5795C16.9868 5.42217 17.1873 5.31502 17.4055 5.27162C17.6238 5.22821 17.85 5.25049 18.0555 5.33564C18.2611 5.42078 18.4368 5.56498 18.5604 5.74998C18.684 5.93499 18.75 6.1525 18.75 6.375C18.75 6.67337 18.6315 6.95952 18.4205 7.1705C18.2095 7.38147 17.9234 7.5 17.625 7.5ZM15 12C15 12.5933 14.8241 13.1734 14.4944 13.6667C14.1648 14.1601 13.6962 14.5446 13.1481 14.7716C12.5999 14.9987 11.9967 15.0581 11.4147 14.9424C10.8328 14.8266 10.2982 14.5409 9.87868 14.1213C9.45912 13.7018 9.1734 13.1672 9.05764 12.5853C8.94189 12.0033 9.0013 11.4001 9.22836 10.8519C9.45542 10.3038 9.83994 9.83524 10.3333 9.50559C10.8266 9.17595 11.4067 9 12 9C12.7956 9 13.5587 9.31607 14.1213 9.87868C14.6839 10.4413 15 11.2044 15 12Z\" fill=\"white\"></path>\n</g>\n</svg>\n"}
className={`w-html-embed`} />
</Link>
<Link
aria-label={"YouTube"}
className={`w-link chbermr cld4m44 c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p cl60rel czukzo6`}>
<HtmlEmbed
code={"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<g opacity=\"0.4\">\n<path d=\"M21.9684 6.5175C21.8801 6.17189 21.7109 5.85224 21.4747 5.58491C21.2385 5.31758 20.9421 5.11024 20.61 4.98C17.3962 3.73875 12.2812 3.75 12 3.75C11.7188 3.75 6.60375 3.73875 3.39 4.98C3.0579 5.11024 2.76153 5.31758 2.52534 5.58491C2.28915 5.85224 2.1199 6.17189 2.03156 6.5175C1.78875 7.45313 1.5 9.16313 1.5 12C1.5 14.8369 1.78875 16.5469 2.03156 17.4825C2.11977 17.8283 2.28895 18.1481 2.52515 18.4156C2.76136 18.6831 3.0578 18.8906 3.39 19.0209C6.46875 20.2088 11.2875 20.25 11.9381 20.25H12.0619C12.7125 20.25 17.5341 20.2088 20.61 19.0209C20.9422 18.8906 21.2386 18.6831 21.4748 18.4156C21.711 18.1481 21.8802 17.8283 21.9684 17.4825C22.2113 16.545 22.5 14.8369 22.5 12C22.5 9.16313 22.2113 7.45313 21.9684 6.5175ZM15.0553 12.6113L11.3053 15.2363C11.1931 15.3148 11.0616 15.3612 10.9249 15.3703C10.7883 15.3794 10.6517 15.351 10.5301 15.288C10.4085 15.225 10.3064 15.1299 10.235 15.013C10.1636 14.8962 10.1256 14.762 10.125 14.625V9.375C10.125 9.2378 10.1627 9.10324 10.2339 8.98597C10.3051 8.86869 10.4071 8.77319 10.5289 8.70987C10.6506 8.64655 10.7873 8.61783 10.9242 8.62683C11.0611 8.63584 11.1929 8.68222 11.3053 8.76094L15.0553 11.3859C15.154 11.4551 15.2345 11.547 15.2901 11.6539C15.3457 11.7608 15.3747 11.8795 15.3747 12C15.3747 12.1205 15.3457 12.2392 15.2901 12.3461C15.2345 12.453 15.154 12.5449 15.0553 12.6141V12.6113Z\" fill=\"white\"></path>\n</g>\n</svg>\n"}
className={`w-html-embed`} />
</Link>
</Box>
</Box>
<Box
className={`w-box cry9bxc c1lxiyww c1s46o9r cdczzub c1t3frhm c1jjfh4b czqy8m4 c10x096o`}>
<Box
tag={"nav"}
aria-labelledby={"menu2Title"}
className={`w-box cry9bxc c1z0l37u c1ml0hr7 c1lfjoq7 c5m8ase clv8gve`}>
<Heading
tag={"h2"}
id={"menu2Title"}
className={`w-heading c160atll c11dowh9 c32myit cwrra4i czt9u4x`}>
{"Resources"}
</Heading>
<List
className={`w-list c34dwh1 c1y6imu0 c1cn3fw9 cry9bxc ceu66s9 c12ae6v5 c1lfjoq7`}>
<ListItem
className={`w-list-item`}>
<Link
href={"/"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"Blog"}
</Link>
</ListItem>
<ListItem
className={`w-list-item`}>
<Link
href={"/"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"Newsletter"}
</Link>
</ListItem>
<ListItem
className={`w-list-item`}>
<Link
href={"/"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"Guide"}
</Link>
</ListItem>
</List>
</Box>
<Box
tag={"nav"}
aria-labelledby={"menu3Title"}
className={`w-box cry9bxc c1z0l37u c1ml0hr7 c1lfjoq7`}>
<Heading
tag={"h2"}
id={"menu3Title"}
className={`w-heading c160atll c11dowh9 c32myit cwrra4i czt9u4x`}>
{"Contact"}
</Heading>
<List
className={`w-list c34dwh1 c1y6imu0 c1cn3fw9 cry9bxc ceu66s9 c12ae6v5 c1lfjoq7`}>
<ListItem
className={`w-list-item`}>
<Link
href={"/"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"ne7orare@Gmail.com"}
</Link>
</ListItem>
<ListItem
className={`w-list-item`}>
<Link
href={"/"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"Book a Call"}
</Link>
</ListItem>
<ListItem
className={`w-list-item`}>
<Link
href={"/"}
className={`w-link c12y6bqh csru8nn c1e9wxra c422x95 c1kectvc c18nx7en c13zjl4p ch11gwv c1md20bl c1e892th c1qyy4dh ct02u4h c1e7helk c1l0vha7 csyy8v5 c1bc2i7x c17r8x7j c135vpv5 c1sche0c c1l2989r c3qzgd0 c1y6imu0 cl60rel czukzo6 c12mjb61 c1223h70`}>
{"Qianhai · Shenzhen · Greater Bay Area"}
</Link>
</ListItem>
</List>
</Box>
</Box>
</Box>
<Box
className={`w-box cry9bxc c18v2pa2 c1lxiyww c16xs6ny`}>
<Box
className={`w-box cry9bxc c1qyy4dh c1wt8a7g c1md20bl c1e892th c1y4fwd4 c1jjfh4b`}>
<Text
className={`w-text`}>
{"© 2026 The Fortune Cookies Drift Project."}
</Text>
</Box>
</Box>
</Box>
</Box>
</Box>
</Fragment_1>
</Slot>
</Box>
</Body>
}


      export { Page }
    