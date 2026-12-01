/**
 * QB Demo Animation — Interactive windshear question preview
 * Renders answer cards with typewriter effect in the demo panel.
 */

// English fallback demo data; overlaid with translated copy from i18n once ready.
const demoData = [
    {
        question: "What is the difference between predictive and reactive windshear?",
        title: "Predictive (PWS) vs Reactive (GPWS Mode 7)",
        answer: "Predictive windshear uses the weather radar to detect shear ahead \u2014 it gives you time to avoid, but it needs moisture, so dry microbursts can go undetected. Reactive is GPWS Mode 7 \u2014 it uses air data and inertial sensors to detect shear you\u2019re already in. Predictive means avoid; reactive means escape.",
        ref: "B777 FCOM 10.46, 10.11",
        headers: ["", "Predictive (PWS)", "Reactive (Mode 7)"],
        rows: [
            ["System", "Weather radar (Doppler \u2014 needs moisture)", "GPWS / GPWC Mode 7"],
            ["Envelope", "Scans below ~2,300 ft RA; alerts below ~1,200 ft RA", "Alerts below 1,500 ft RA; active from rotation"],
            ["Caution", "Amber WINDSHEAR \u2014 \"MONITOR RADAR DISPLAY\" ~3 NM ahead", "\u2014"],
            ["Warning (TO)", "Red WINDSHEAR \u2014 \"WINDSHEAR AHEAD, WINDSHEAR AHEAD\"", "\u2014"],
            ["Warning (APP)", "Red WINDSHEAR \u2014 \"GO AROUND, WINDSHEAR AHEAD\" \u2264~1.5 NM", "\u2014"],
            ["Encounter", "\u2014", "Siren + \"WINDSHEAR \u00d73\" \u2014 red WINDSHEAR on PFDs, Master WARNING"],
            ["Key limitation", "Dry microbursts may go undetected", "No look-ahead \u2014 alerts only when in the shear"]
        ],
        traps: [
            ["Reactive windshear uses weather radar", "Wrong. Predictive = radar; reactive = GPWS Mode 7, computed from air data and inertial sensors."],
            ["Predictive windshear works in all conditions", "Wrong. It needs moisture for Doppler returns. A dry microburst produces no radar signature."]
        ],
        personal: ["What aircraft type are you preparing for?", "Any dry microburst scenarios from your training?"],
        follow: [
            { tag: "Flight Director", q: "Why do you follow the Flight Director during a windshear encounter?" },
            { tag: "PWS Warning", q: "Would you perform a go-around or a windshear escape manoeuvre? Which procedure would you follow?" },
            { tag: "Airspeed Loss", q: "If airspeed suddenly decreases after V1 but before VR, how would you determine when 2,000 feet of runway remains?" }
        ]
    },
    {
        question: "You get a predictive windshear warning on short final \u2014 what\u2019s your decision process and how does it differ from getting a reactive alert at the same point?",
        title: "Windshear Alert on Short Final \u2014 Predictive vs Reactive Response",
        answer: "If I get a predictive warning on short final \u2014 amber or red \u2014 the shear is still ahead of me. I have a decision window. Red warning with \u2018GO AROUND, WINDSHEAR AHEAD\u2019: that\u2019s a go-around, no deliberation. Amber caution: I\u2019m assessing \u2014 what does the radar show, what\u2019s the trend, can I confirm with the ATIS or tower. But I\u2019m biased toward the go-around because I\u2019m low, slow, and in the approach configuration with limited energy margin. If I get a reactive alert at the same point \u2014 siren, \u2018WINDSHEAR WINDSHEAR WINDSHEAR\u2019 \u2014 there is no decision to make. I\u2019m in it. TOGA, follow the flight director pitch command, do not retract anything, fly the escape manoeuvre. The difference is fundamental: predictive gives you a decision gate; reactive takes that gate away because the event is already happening.",
        ref: "B777 FCOM 10.46, B777 QRH Windshear Escape",
        headers: ["", "Predictive Alert on Short Final", "Reactive Alert on Short Final"],
        rows: [
            ["Situation", "Shear detected ahead \u2014 not yet in it", "Aircraft is in the shear event"],
            ["Decision", "Go-around (red) or assess + bias toward go-around (amber)", "No decision \u2014 execute escape manoeuvre"],
            ["Action", "Go-around per SOP; consider alternate approach or hold", "TOGA, follow FD pitch guidance, do not change configuration"],
            ["Config change", "Normal go-around \u2014 gear up, flap schedule per SOP", "Do NOT retract flaps or gear until clear of shear"],
            ["After clear", "Assess weather, coordinate with ATC, consider delay or diversion", "Same \u2014 plus assess aircraft performance and crew state"]
        ],
        traps: [
            ["Amber caution on short final \u2014 continue the approach and monitor", "Dangerous mindset. At low altitude with limited energy, the bias must be toward go-around. \u201cMonitor\u201d is not a plan."],
            ["Reactive alert \u2014 initiate a normal go-around", "Wrong. The windshear escape manoeuvre is not a normal go-around. TOGA thrust, follow FD pitch command, no configuration changes until confirmed clear."],
            ["Retract flaps to clean up during the escape", "Wrong. Any configuration change during shear escape risks further performance loss. Fly through it in current configuration."]
        ],
        personal: ["What\u2019s your airline\u2019s specific windshear go-around policy?", "Have you trained the escape manoeuvre in the sim recently?"],
        follow: ["Predictive warning just before the threshold \u2014 go around or land?", "After the escape, ATC offers immediate re-approach \u2014 what factors?"]
    },
    {
        question: "You\u2019re departing from a hot, dry airport with known microburst activity but the radar shows nothing ahead \u2014 what changes in your threat assessment and what tools do you still have?",
        title: "Dry Microburst Departure \u2014 No Radar Return",
        answer: "The critical recognition is that the radar showing nothing does not mean the threat is absent \u2014 it means the predictive system is blind. Dry microbursts have no precipitation, so there\u2019s no Doppler return. My primary look-ahead tool is gone. What I still have: reactive windshear \u2014 GPWS Mode 7 will still trigger if we fly into shear, because it works from air data and inertial sensors, not radar. I also have the LLWAS or TDWR if the airport has them \u2014 tower will issue wind shear advisories based on those. And I have PIREPS from preceding traffic. This changes my threat assessment: I\u2019m treating this as a confirmed threat environment, not a \u2018possible\u2019 one. That means maximum performance takeoff, review the escape manoeuvre with the PM before pushback, brief specific altitude triggers for escape initiation, and monitor tower frequency closely for any reported shear. If the reports are significant and recent, I\u2019m considering a delay.",
        ref: "B777 FCOM 10.46 PWS Limitations, ICAO Doc 9817 Ch. 5",
        headers: ["Tool", "Available?", "Notes"],
        rows: [
            ["Predictive (PWS)", "Not effective", "No moisture \u2192 no Doppler return \u2192 no alert"],
            ["Reactive (Mode 7)", "Yes", "Works from air data + inertial \u2014 independent of moisture"],
            ["LLWAS / TDWR", "If installed", "Ground-based; airport provides alerts via tower"],
            ["PIREPS", "Yes", "Preceding aircraft reports; ask tower directly"],
            ["Visual cues", "Limited", "Dust rings, virga, sudden surface wind shifts \u2014 not reliable"]
        ],
        traps: [
            ["Radar is clear so the threat is low", "The most dangerous answer you can give. No return in dry conditions means the sensor is blind, not that the sky is safe."],
            ["We have EGPWS so we\u2019re protected", "Reactive only. It tells you you\u2019re in the shear after entry. No protection before that."],
            ["Delay departure until conditions improve", "Not wrong, but incomplete as a standalone answer. The panel wants to hear your threat assessment and what tools remain, not just avoidance."]
        ],
        personal: ["Does your airline have specific dry microburst procedures?", "Which airports on your route network are known for dry microbursts?"],
        follow: ["Reactive windshear at 400 ft after takeoff \u2014 walk through the escape", "Crew ahead reports moderate shear \u2014 what\u2019s your go/delay decision?"]
    }
];

/**
 * Apply i18n translations to demo data
 */
function applyI18nToDemoData(dict) {
    const demo = dict && dict.demo;
    if (!demo || !Array.isArray(demo.questions)) return;
    demo.questions.forEach((q, i) => {
        if (!demoData[i]) return;
        if (q.question) demoData[i].question = q.question;
        if (q.title) demoData[i].title = q.title;
        if (q.answer) demoData[i].answer = q.answer;
    });
}

/**
 * GA tracking for follow-up clicks
 */
function trackFollowupClick(question) {
    if (typeof gtag === 'function') {
        gtag('event', 'demo_followup_click', {
            'question': question,
            'page_location': window.location.href
        });
    }
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let typeTimer = null;

function render(i, skipAnim) {
    const d = demoData[i];
    const demoBody = document.getElementById('demo-body');
    if (!demoBody || !d) return;

    if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }

    const rows = d.rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('');

    const follows = d.follow.map((t, j) => {
        const item = typeof t === 'string' ? { tag: '', q: t } : t;
        const tagHtml = item.tag ? '<span class="followup-tag">' + esc(item.tag) + '</span>' : '';
        if (i === 0) return '<button class="followup-btn" onclick="render(' + (j + 1) + ',true)">' + tagHtml + esc(item.q) + '</button>';
        return '<button class="followup-btn" disabled>' + tagHtml + esc(item.q) + '</button>';
    }).join('');

    const back = i > 0 ? '<button class="followup-btn" onclick="render(0,true)">Back to original question</button>' : '';

    const restHtml =
        '<div class="ac-rest" id="acRest">' +
        '<hr>' +
        '<div class="section-label">Likely Follow-Ups</div>' +
        follows + back +
        '<hr>' +
        '<table><thead><tr>' + d.headers.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table>' +
        '<hr>' +
        '<div class="action-bar">' +
        '<i class="fa-regular fa-copy"></i>' +
        '<i class="fa-regular fa-thumbs-up"></i>' +
        '<i class="fa-regular fa-thumbs-down"></i>' +
        '<i class="fa-regular fa-star"></i>' +
        '<i class="fa-solid fa-arrow-up-right-from-square"></i>' +
        '</div>' +
        '</div>';

    const fullAnswer = esc(d.answer)
        .replace('Predictive', '<b>Predictive</b>')
        .replace('weather radar', '<b>weather radar</b>')
        .replace('Reactive', '<b>Reactive</b>')
        .replace('GPWS', '<b>GPWS</b>');

    demoBody.innerHTML =
        '<div class="qb-bubble">' + esc(d.question) + '</div>' +
        '<div class="answer-card">' +
        '<div class="ac-title">' + esc(d.title) + '</div>' +
        '<div class="ac-question">' + esc(d.question) + '</div>' +
        '<div class="section-label">What to Say</div>' +
        '<div class="wts-text" id="wtsText"></div>' +
        restHtml +
        '</div>';

    const wtsEl = document.getElementById('wtsText');
    const restEl = document.getElementById('acRest');

    if (skipAnim) {
        wtsEl.innerHTML = fullAnswer;
        restEl.classList.add('show');
        return;
    }

    // Typewriter effect
    const plainText = d.answer;
    let pos = 0;
    wtsEl.innerHTML = '<span class="wts-cursor"></span>';
    typeTimer = setInterval(() => {
        pos += 2;
        if (pos >= plainText.length) {
            clearInterval(typeTimer); typeTimer = null;
            wtsEl.innerHTML = fullAnswer;
            setTimeout(() => restEl.classList.add('show'), 200);
            return;
        }
        wtsEl.innerHTML = esc(plainText.slice(0, pos)) + '<span class="wts-cursor"></span>';
    }, 20);
}

// Make render globally accessible for onclick handlers
window.render = render;

// Start demo when card scrolls into view
function startDemoObserver() {
    const demoCard = document.getElementById('demo-card');
    if (!demoCard) return;

    const obs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            render(0);
            obs.disconnect();
        }
    }, { threshold: 0.3 });
    obs.observe(demoCard);
}

// Wait for i18n before starting
if (window.__i18nOnReady) {
    window.__i18nOnReady((dict) => {
        applyI18nToDemoData(dict);
        startDemoObserver();
    });
} else {
    document.addEventListener('DOMContentLoaded', startDemoObserver);
}
