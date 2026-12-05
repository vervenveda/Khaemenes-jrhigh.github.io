import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync('index.html','utf8');
const main=html.slice(html.indexOf('<main id="main">'),html.indexOf('</main>'));
const expected=["A calm Grades 6–8 home base for complete curricula, daily routines, trusted learning tools, creativity, family support, growing independence, and a clear path toward High School.","Students and families have different jobs","Students get a simple route into learning. Families get the wider view: expectations, grade pathways, support, records, and the transition toward High School.","Choose your grade, open today’s curriculum, use the Daily Basecamp rhythm, and reach trusted learning tools without wandering through the whole ecosystem.","Review the complete grade portals, assessments, family-controlled records, learning resources, and Grade 8 transition into Khaemenes High.","Grade 8 already contains a full high-school-readiness curriculum. The campus now makes that transition explicit, while offering optional early career exploration without turning Middle School into a career-placement system.","Preview Grades 9–12, academic departments, student and family portals, health and PE, research resources, and the high-school transition architecture.","Older Middle School learners may explore interests and professional skills as curiosity-building activities. Formal Career assessment remains a later-stage tool rather than a requirement here.","Trusted tools, thoughtfully organized","This directory reads the central Verve N Veda federation and only accepts resources explicitly suitable for Middle School, parents, or educators. A small safe core remains available if the registry cannot load.","Guidance for growing independence","Guide growing independence without taking it over.","Middle School is a transition in responsibility. Families can support planning, records, accessibility, healthy routines, and High School preparation while students increasingly own their work.","Planning &amp; Records","Each grade portal includes curriculum, weekly assessments, midterm/final work, teacher tools, portfolio evidence, and family-controlled local records.","Academy Connection","The central family registry bridge remains connected on this landing page so Middle School stays part of the same Khaemenes family architecture as the other school stages.","One stage of a larger journey","Students can reach the Academy, High School, research, creative learning, professional tools, and the public Verve N Veda gateway without the main page becoming a giant directory."];
assert.equal(expected.length,19);
for(const source of expected){
 const matches=[...main.matchAll(/<p\b([^>]*)>([^<]+)<\/p>/gi)].filter(x=>x[2].trim()===source);
 assert.equal(matches.length,1,source);
 assert.match(matches[0][1],/\bdata-i18n-display\b/,source);
 assert.doesNotMatch(matches[0][1],/data-i18n-public/,source);
}
assert.equal([...html.matchAll(/<script\b[^>]*src=["']([^"']*vnv-language\.js[^"']*)["'][^>]*>/gi)].length,1);
assert.ok(html.includes('https://vervenveda.com/assets/vnv-language.js?v=20261203-universal-rc12'));
assert.doesNotMatch(html.match(/<p\b[^>]*id="status"[^>]*>/)?.[0]??'',/data-i18n-(?:display|public)/);
const enrolled=main.slice(main.indexOf('id="middleEnrolledTools"'),main.indexOf('class="hero-stat-grid"'));
assert.doesNotMatch(enrolled,/data-i18n-(?:display|public|formatted)/);
console.log('MIDDLE_STATIC_PARAGRAPH_CONTRACT=PASS',expected.length);
