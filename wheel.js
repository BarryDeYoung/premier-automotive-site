const repeat=(n,shape)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${360*i/n})">${shape}</g>`).join('')
const disc=(r,color)=>`<circle r="${r}" fill="${color}"/>`
export default `<svg viewBox="-230 -230 460 460" aria-hidden="true">
<defs>
<linearGradient id="metal" x2=".85" y2="1"><stop stop-color="#fff"/><stop offset=".3" stop-color="#888e95"/><stop offset=".48" stop-color="#f7f8fa"/><stop offset=".75" stop-color="#5f646a"/><stop offset="1" stop-color="#ddd"/></linearGradient>
<radialGradient id="rubber"><stop offset=".7" stop-color="#060709"/><stop offset=".88" stop-color="#313338"/><stop offset=".96" stop-color="#17191c"/><stop offset="1" stop-color="#08090b"/></radialGradient>
</defs>
<g id="rotor">${disc(138,'url(#metal)')}
${repeat(65,'<path d="M0 -137l2 6" stroke="#45484b"/>')}
${repeat(32,'<g fill="#363839"><circle cy="-124" r="3"/><circle cx="5" cy="-111" r="3"/><circle cx="13" cy="-98" r="3"/></g>')}
${disc(83,'#45484d')}${disc(74,'url(#metal)')}
${repeat(5,'<circle cy="-34" r="7" fill="#191a1b"/>')}${disc(20,'#16171a')}</g>
<path d="M-116 -86Q-167 -5 -117 83L-81 60Q-105 0 -81 -63Z" fill="#41454b" stroke="#15171b" stroke-width="6"/>
<g id="rim">
<circle r="181" fill="none" stroke="url(#rubber)" stroke-width="56"/>
${repeat(120,'<path d="M0 -210l3 8" stroke="#07080a" stroke-width="3"/>')}
<circle r="154" fill="none" stroke="url(#metal)" stroke-width="12"/>
${repeat(5,'<path d="M-23 -22L-60 -141L-42 -147L0 -55L42 -147L60 -141L23 -22Z" fill="url(#metal)" stroke="#34373b" stroke-width="4"/><path d="M-53 -142L-12 -27M53 -142L12 -27" stroke="#fff" stroke-width="3"/>')}
${disc(45,'url(#metal)')}${repeat(5,'<circle cy="-33" r="7" fill="#191a1b"/><circle cy="-33" r="4" fill="url(#metal)"/>')}${disc(22,'#191a1b')}${disc(18,'url(#metal)')}</g></svg>`
